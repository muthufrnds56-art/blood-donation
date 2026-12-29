const Donor = require("../models/Donor");
const Hospital = require("../models/Hospital");
const BloodRequest = require("../models/BloodRequest");
const OrganRequest = require("../models/OrganRequest");
const DonationHistory = require("../models/DonationHistory");
const User = require("../models/User");
const Report = require("../models/Report");
const Admin = require("../models/Admin");

// GET /api/admin/stats  -> dashboard summary numbers for charts
const getStats = async (req, res, next) => {
  try {
    const [totalDonors, totalHospitals, totalUsers, pendingBlood, pendingOrgan, totalDonations] = await Promise.all([
      Donor.countDocuments(),
      Hospital.countDocuments(),
      User.countDocuments(),
      BloodRequest.countDocuments({ status: "Pending" }),
      OrganRequest.countDocuments({ status: "Pending" }),
      DonationHistory.countDocuments(),
    ]);

    const bloodGroupBreakdown = await Donor.aggregate([
      { $group: { _id: "$bloodGroup", count: { $sum: 1 } } },
    ]);

    const donationsByMonth = await DonationHistory.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m", date: "$donationDate" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      totalDonors,
      totalHospitals,
      totalUsers,
      pendingBlood,
      pendingOrgan,
      totalDonations,
      bloodGroupBreakdown,
      donationsByMonth,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/admin/reports  (generate a report record)
const generateReport = async (req, res, next) => {
  try {
    const admin = await Admin.findOne({ user: req.user._id });
    if (!admin) return res.status(403).json({ message: "Only admins can generate reports" });

    const { hospitalId, bloodReport, organReport } = req.body;
    const totalDonations = await DonationHistory.countDocuments(hospitalId ? { hospital: hospitalId } : {});

    const report = await Report.create({
      admin: admin._id,
      hospital: hospitalId || undefined,
      totalDonations,
      bloodReport,
      organReport,
    });

    res.status(201).json(report);
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/reports
const getReports = async (req, res, next) => {
  try {
    const reports = await Report.find().populate("hospital", "hospitalName").sort({ generatedDate: -1 });
    res.json(reports);
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/users
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/admin/users/:id
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    await user.deleteOne();
    res.json({ message: "User removed" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getStats, generateReport, getReports, getAllUsers, deleteUser };
