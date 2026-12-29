const express = require("express");
const router = express.Router();
const { getMyNotifications, createNotification, markAsRead } = require("../controllers/notificationController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get("/", protect, getMyNotifications);
router.post("/", protect, authorize("admin", "hospital"), createNotification);
router.put("/:id/read", protect, markAsRead);

module.exports = router;
