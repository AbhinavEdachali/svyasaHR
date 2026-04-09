const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema({
  application: { type: mongoose.Schema.Types.ObjectId, ref: "Application", required: true },
  salaryOffered: { type: Number, required: true },
  status: { type: String, enum: ["pending", "accepted", "declined", "withdrawn"], default: "pending" },
  offerDate: { type: Date, default: Date.now },
  joinDate: { type: Date },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Offer", offerSchema);
