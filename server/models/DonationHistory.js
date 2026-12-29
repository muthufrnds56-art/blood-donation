const mongoose = require("mongoose");

const donationHistorySchema = new mongoose.Schema(
  {
    donor: { type: mongoose.Schema.Types.ObjectId, ref: "Donor", required: true },
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital", required: true },
    type: { type: String, enum: ["Blood", "Organ"], required: true },
    quantity: { type: String, required: true }, // e.g. "1 unit" or organ name
    donationDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DonationHistory", donationHistorySchema);
