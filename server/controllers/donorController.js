const Donor = require("../models/Donor");
const { withDistance } = require("../utils/geo");

// GET /api/donors  (filter by bloodGroup, organType, availability, location)
// Optional ?lat=&lng=&radius=  -> only donors within radius km of that point, sorted
// nearest-first, each result gets a distanceKm field.
const getDonors = async (req, res, next) => {
  try {
    const { bloodGroup, organType, availability, location, lat, lng, radius } = req.query;
    const filter = {};
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (organType) filter.organType = organType;
    if (availability !== undefined) filter.availability = availability === "true";
    if (location) filter.location = { $regex: location, $options: "i" };

    const donors = await Donor.find(filter).populate("user", "name email phone address");
    const result = withDistance(donors, lat, lng, { radiusKm: radius, dropMissing: !!lat });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// GET /api/donors/:id
const getDonorById = async (req, res, next) => {
  try {
    const donor = await Donor.findById(req.params.id).populate("user", "name email phone address");
    if (!donor) return res.status(404).json({ message: "Donor not found" });
    res.json(donor);
  } catch (err) {
    next(err);
  }
};

// GET /api/donors/me
const getMyDonorProfile = async (req, res, next) => {
  try {
    const donor = await Donor.findOne({ user: req.user._id }).populate("user", "name email phone address");
    if (!donor) return res.status(404).json({ message: "Donor profile not found" });
    res.json(donor);
  } catch (err) {
    next(err);
  }
};

// PUT /api/donors/:id
const updateDonor = async (req, res, next) => {
  try {
    const donor = await Donor.findById(req.params.id);
    if (!donor) return res.status(404).json({ message: "Donor not found" });

    if (donor.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to update this profile" });
    }

    const updatable = ["bloodGroup", "organType", "availability", "lastDonationDate", "location", "latitude", "longitude"];
    updatable.forEach((field) => {
      if (req.body[field] !== undefined) donor[field] = req.body[field];
    });

    await donor.save();
    res.json(donor);
  } catch (err) {
    next(err);
  }
};

module.exports = { getDonors, getDonorById, getMyDonorProfile, updateDonor };
