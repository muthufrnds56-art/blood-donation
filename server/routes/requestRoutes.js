const express = require("express");
const router = express.Router();
const { getBloodRequests, createBloodRequest, updateBloodRequest } = require("../controllers/requestController");
const { getOrganRequests, createOrganRequest, updateOrganRequest } = require("../controllers/organRequestController");
const { protect, authorize } = require("../middleware/authMiddleware");

// Blood requests
router.get("/blood", getBloodRequests);
router.post("/blood", protect, authorize("hospital"), createBloodRequest);
router.put("/blood/:id", protect, updateBloodRequest);

// Organ requests
router.get("/organ", getOrganRequests);
router.post("/organ", protect, authorize("hospital"), createOrganRequest);
router.put("/organ/:id", protect, updateOrganRequest);

module.exports = router;
