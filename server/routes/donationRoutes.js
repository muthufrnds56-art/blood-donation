const express = require("express");
const router = express.Router();
const { getDonationHistory, logDonation } = require("../controllers/donationController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get("/", getDonationHistory);
router.post("/", protect, authorize("hospital"), logDonation);

module.exports = router;
