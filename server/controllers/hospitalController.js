const Hospital = require("../models/Hospital");
const { withDistance } = require("../utils/geo");

// GET /api/hospitals
// Optional ?lat=&lng=&radius=  -> only hospitals within radius km, sorted nearest-first,
// each result gets a distanceKm field. Without lat/lng, behaves as before.
const getHospitals = async (req, res, next) => {
  try {
    const { lat, lng, radius } = req.query;
    const hospitals = await Hospital.find().populate("user", "name email phone");
    const result = withDistance(hospitals, lat, lng, { radiusKm: radius, dropMissing: !!lat });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// GET /api/hospitals/me
const getMyHospitalProfile = async (req, res, next) => {
  try {
    const hospital = await Hospital.findOne({ user: req.user._id }).populate("user", "name email phone");
    if (!hospital) return res.status(404).json({ message: "Hospital profile not found" });
    res.json(hospital);
  } catch (err) {
    next(err);
  }
};

// PUT /api/hospitals/:id  (admin verifies hospital, or hospital updates own info)
const updateHospital = async (req, res, next) => {
  try {
    const hospital = await Hospital.findById(req.params.id);
    if (!hospital) return res.status(404).json({ message: "Hospital not found" });

    if (hospital.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatable = ["hospitalName", "address", "contact", "email", "verified", "latitude", "longitude"];
    updatable.forEach((field) => {
      if (req.body[field] !== undefined) hospital[field] = req.body[field];
    });

    await hospital.save();
    res.json(hospital);
  } catch (err) {
    next(err);
  }
};

module.exports = { getHospitals, getMyHospitalProfile, updateHospital };
