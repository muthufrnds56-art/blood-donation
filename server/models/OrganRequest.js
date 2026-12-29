const mongoose = require("mongoose");

const organRequestSchema = new mongoose.Schema(
  {
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital", required: true },
    organType: { type: String, required: true },
    patientName: { type: String, required: true },
    status: { type: String, enum: ["Pending", "Fulfilled", "Cancelled"], default: "Pending" },
    requestDate: { type: Date, default: Date.now },
    urgency: { type: String, enum: ["Normal", "Urgent", "Critical"], default: "Normal" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("OrganRequest", organRequestSchema);
