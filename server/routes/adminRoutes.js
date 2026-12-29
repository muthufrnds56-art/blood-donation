const express = require("express");
const router = express.Router();
const {
  getStats,
  generateReport,
  getReports,
  getAllUsers,
  deleteUser,
} = require("../controllers/adminController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.use(protect, authorize("admin"));

router.get("/stats", getStats);
router.get("/reports", getReports);
router.post("/reports", generateReport);
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);

module.exports = router;
