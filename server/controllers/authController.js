const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Admin = require("../models/Admin");
const Hospital = require("../models/Hospital");
const Donor = require("../models/Donor");
const generateToken = require("../utils/generateToken");

// @desc Register a new user (donor / hospital / admin)
// @route POST /api/auth/register
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, phone, role, address, profile } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: role || "donor",
      address,
    });

    // Create role-specific profile
    if (user.role === "donor" && profile) {
      await Donor.create({
        user: user._id,
        bloodGroup: profile.bloodGroup,
        organType: profile.organType || "None",
        location: profile.location || address,
        latitude: profile.latitude,
        longitude: profile.longitude,
      });
    } else if (user.role === "hospital" && profile) {
      await Hospital.create({
        user: user._id,
        hospitalName: profile.hospitalName,
        address: profile.address || address,
        contact: profile.contact || phone,
        email,
        licenseNo: profile.licenseNo,
        latitude: profile.latitude,
        longitude: profile.longitude,
      });
    } else if (user.role === "admin") {
      await Admin.create({ user: user._id });
    }

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (err) {
    next(err);
  }
};

// @desc Login user
// @route POST /api/auth/login
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (err) {
    next(err);
  }
};

// @desc Get current logged-in user
// @route GET /api/auth/me
const getMe = async (req, res, next) => {
  try {
    res.json(req.user);
  } catch (err) {
    next(err);
  }
};

module.exports = { registerUser, loginUser, getMe };
