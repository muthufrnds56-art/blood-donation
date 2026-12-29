const mongoose = require("mongoose");

const bloodRequestSchema = new mongoose.Schema(
  {
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital", required: true },
    bloodGroup: {
      type: String,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
      required: true,
    },
    unitsRequired: { type: Number, required: true, min: 1 },
    patientName: { type: String, required: true },
    status: { type: String, enum: ["Pending", "Fulfilled", "Cancelled"], default: "Pending" },
    requestDate: { type: Date, default: Date.now },
    urgency: { type: String, enum: ["Normal", "Urgent", "Critical"], default: "Normal" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BloodRequest", bloodRequestSchema);
