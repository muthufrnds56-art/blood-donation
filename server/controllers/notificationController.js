const Notification = require("../models/Notification");

// GET /api/notifications  (current user's notifications)
const getMyNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ user: req.user._id }).sort({ date: -1 });
    res.json(notifications);
  } catch (err) {
    next(err);
  }
};

// POST /api/notifications  (admin can broadcast / send to specific user)
const createNotification = async (req, res, next) => {
  try {
    const { userId, message, type } = req.body;
    const notification = await Notification.create({ user: userId, message, type });
    res.status(201).json(notification);
  } catch (err) {
    next(err);
  }
};

// PUT /api/notifications/:id/read
const markAsRead = async (req, res, next) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) return res.status(404).json({ message: "Notification not found" });
    if (notification.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }
    notification.status = "Read";
    await notification.save();
    res.json(notification);
  } catch (err) {
    next(err);
  }
};

module.exports = { getMyNotifications, createNotification, markAsRead };
