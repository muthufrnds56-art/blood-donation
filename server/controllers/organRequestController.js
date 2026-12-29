const OrganRequest = require("../models/OrganRequest");
const Hospital = require("../models/Hospital");
const Notification = require("../models/Notification");
const Donor = require("../models/Donor");
const { getDistanceKm } = require("../utils/geo");

const DEFAULT_DONOR_RADIUS_KM = 25;
const DEFAULT_HOSPITAL_RADIUS_KM = 50;

// GET /api/requests/organ
// Optional ?lat=&lng=&radius= -> only requests from hospitals within radius km of that point.
const getOrganRequests = async (req, res, next) => {
  try {
    const { status, organType, lat, lng, radius } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (organType) filter.organType = organType;

    const requests = await OrganRequest.find(filter)
      .populate({ path: "hospital", populate: { path: "user", select: "name phone" } })
      .sort({ createdAt: -1 });

    const hasOrigin = lat !== undefined && lng !== undefined;
    if (!hasOrigin) return res.json(requests);

    const withDist = requests
      .map((r) => {
        const obj = r.toObject();
        obj.distanceKm = r.hospital
          ? getDistanceKm(Number(lat), Number(lng), r.hospital.latitude, r.hospital.longitude)
          : null;
        return obj;
      })
      .filter((r) => (r.distanceKm === null ? false : r.distanceKm <= Number(radius || DEFAULT_HOSPITAL_RADIUS_KM)))
      .sort((a, b) => a.distanceKm - b.distanceKm);

    res.json(withDist);
  } catch (err) {
    next(err);
  }
};

// POST /api/requests/organ  (hospital only)
// Notifies only nearby, available, matching donors and alerts nearby hospitals.
const createOrganRequest = async (req, res, next) => {
  try {
    const hospital = await Hospital.findOne({ user: req.user._id });
    if (!hospital) return res.status(403).json({ message: "Only hospitals can create organ requests" });

    const { organType, patientName, urgency, radiusKm } = req.body;
    const request = await OrganRequest.create({ hospital: hospital._id, organType, patientName, urgency });

    const donorRadius = Number(radiusKm) || DEFAULT_DONOR_RADIUS_KM;
    const hasHospitalLocation = hospital.latitude !== undefined && hospital.longitude !== undefined
      && hospital.latitude !== null && hospital.longitude !== null;

    const candidateDonors = await Donor.find({ organType, availability: true }).populate("user", "_id");
    const matchingDonors = hasHospitalLocation
      ? candidateDonors.filter((d) => {
          const dist = getDistanceKm(hospital.latitude, hospital.longitude, d.latitude, d.longitude);
          return dist !== null && dist <= donorRadius;
        })
      : candidateDonors;

    const donorNotifications = matchingDonors.map((d) => ({
      user: d.user._id,
      message: `Urgent need for ${organType} donation at ${hospital.hospitalName}.`,
      type: "Request",
    }));

    let hospitalNotifications = [];
    if (hasHospitalLocation) {
      const otherHospitals = await Hospital.find({ _id: { $ne: hospital._id } }).populate("user", "_id");
      const nearbyHospitals = otherHospitals.filter((h) => {
        const dist = getDistanceKm(hospital.latitude, hospital.longitude, h.latitude, h.longitude);
        return dist !== null && dist <= DEFAULT_HOSPITAL_RADIUS_KM;
      });
      hospitalNotifications = nearbyHospitals.map((h) => ({
        user: h.user._id,
        message: `Nearby hospital ${hospital.hospitalName} requested a ${organType} donor.`,
        type: "Request",
      }));
    }

    const notifications = [...donorNotifications, ...hospitalNotifications];
    if (notifications.length) await Notification.insertMany(notifications);

    res.status(201).json(request);
  } catch (err) {
    next(err);
  }
};

// PUT /api/requests/organ/:id
const updateOrganRequest = async (req, res, next) => {
  try {
    const request = await OrganRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });
    if (req.body.status) request.status = req.body.status;
    await request.save();
    res.json(request);
  } catch (err) {
    next(err);
  }
};

module.exports = { getOrganRequests, createOrganRequest, updateOrganRequest };
