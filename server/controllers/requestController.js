const BloodRequest = require("../models/BloodRequest");
const Hospital = require("../models/Hospital");
const Notification = require("../models/Notification");
const Donor = require("../models/Donor");
const User = require("../models/User");
const { getDistanceKm } = require("../utils/geo");

const DEFAULT_DONOR_RADIUS_KM = 25;
const DEFAULT_HOSPITAL_RADIUS_KM = 50;

// GET /api/requests/blood
// Optional ?lat=&lng=&radius= -> only requests from hospitals within radius km of that
// point ("requests near me" for donors, or "nearby hospitals" for hospital staff).
const getBloodRequests = async (req, res, next) => {
  try {
    const { status, bloodGroup, lat, lng, radius } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (bloodGroup) filter.bloodGroup = bloodGroup;

    const requests = await BloodRequest.find(filter)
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

// POST /api/requests/blood  (hospital only)
// Notifies only nearby, available, matching donors (within radiusKm of the requesting
// hospital) and alerts nearby hospitals so they can help coordinate/fulfil the request.
const createBloodRequest = async (req, res, next) => {
  try {
    const hospital = await Hospital.findOne({ user: req.user._id });
    if (!hospital) return res.status(403).json({ message: "Only hospitals can create blood requests" });

    const { bloodGroup, unitsRequired, patientName, urgency, radiusKm } = req.body;
    const request = await BloodRequest.create({
      hospital: hospital._id,
      bloodGroup,
      unitsRequired,
      patientName,
      urgency,
    });

    const donorRadius = Number(radiusKm) || DEFAULT_DONOR_RADIUS_KM;
    const hasHospitalLocation = hospital.latitude !== undefined && hospital.longitude !== undefined
      && hospital.latitude !== null && hospital.longitude !== null;

    // Notify matching, available donors - restricted to donors near this hospital when
    // the hospital has a known location; falls back to all matching donors otherwise.
    const candidateDonors = await Donor.find({ bloodGroup, availability: true }).populate("user", "_id");
    const matchingDonors = hasHospitalLocation
      ? candidateDonors.filter((d) => {
          const dist = getDistanceKm(hospital.latitude, hospital.longitude, d.latitude, d.longitude);
          return dist !== null && dist <= donorRadius;
        })
      : candidateDonors;

    const donorNotifications = matchingDonors.map((d) => ({
      user: d.user._id,
      message: `Urgent need for ${bloodGroup} blood at ${hospital.hospitalName}. ${unitsRequired} unit(s) required.`,
      type: "Request",
    }));

    // Alert nearby hospitals too, so they can coordinate or route their own donors/stock.
    let hospitalNotifications = [];
    if (hasHospitalLocation) {
      const otherHospitals = await Hospital.find({ _id: { $ne: hospital._id } }).populate("user", "_id");
      const nearbyHospitals = otherHospitals.filter((h) => {
        const dist = getDistanceKm(hospital.latitude, hospital.longitude, h.latitude, h.longitude);
        return dist !== null && dist <= DEFAULT_HOSPITAL_RADIUS_KM;
      });
      hospitalNotifications = nearbyHospitals.map((h) => ({
        user: h.user._id,
        message: `Nearby hospital ${hospital.hospitalName} requested ${unitsRequired} unit(s) of ${bloodGroup} blood.`,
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

// PUT /api/requests/blood/:id
const updateBloodRequest = async (req, res, next) => {
  try {
    const request = await BloodRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });
    if (req.body.status) request.status = req.body.status;
    if (req.body.unitsRequired) request.unitsRequired = req.body.unitsRequired;
    await request.save();
    res.json(request);
  } catch (err) {
    next(err);
  }
};

module.exports = { getBloodRequests, createBloodRequest, updateBloodRequest };
