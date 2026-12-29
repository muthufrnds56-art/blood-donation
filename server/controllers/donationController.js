const DonationHistory = require("../models/DonationHistory");
const Donor = require("../models/Donor");
const Hospital = require("../models/Hospital");

// GET /api/donations
const getDonationHistory = async (req, res, next) => {
  try {
    const { donorId, hospitalId } = req.query;
    const filter = {};
    if (donorId) filter.donor = donorId;
    if (hospitalId) filter.hospital = hospitalId;

    const history = await DonationHistory.find(filter)
      .populate({ path: "donor", populate: { path: "user", select: "name email" } })
      .populate("hospital", "hospitalName")
      .sort({ donationDate: -1 });
    res.json(history);
  } catch (err) {
    next(err);
  }
};

// POST /api/donations  (hospital logs a completed donation)
const logDonation = async (req, res, next) => {
  try {
    const hospital = await Hospital.findOne({ user: req.user._id });
    if (!hospital) return res.status(403).json({ message: "Only hospitals can log donations" });

    const { donorId, type, quantity } = req.body;
    const record = await DonationHistory.create({
      donor: donorId,
      hospital: hospital._id,
      type,
      quantity,
    });

    await Donor.findByIdAndUpdate(donorId, { lastDonationDate: new Date(), availability: false });

    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
};

module.exports = { getDonationHistory, logDonation };
