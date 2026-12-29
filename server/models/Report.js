const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    admin: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true },
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital" },
    totalDonations: { type: Number, default: 0 },
    bloodReport: { type: String },
    organReport: { type: String },
    generatedDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);
