const express = require("express");
const router = express.Router();
const { getHospitals, getMyHospitalProfile, updateHospital } = require("../controllers/hospitalController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getHospitals);
router.get("/me", protect, getMyHospitalProfile);
router.put("/:id", protect, updateHospital);

module.exports = router;
