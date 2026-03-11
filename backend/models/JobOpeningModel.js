const mongoose = require("mongoose");

const jobOpeningSchema = new mongoose.Schema({
  title: { type: String, required: true },
  department: { type: String, required: true },
  location: { type: String },
  type: { type: String, enum: ["full_time", "part_time", "contract", "internship"], default: "full_time" },
  description: { type: String, required: true },
  requirements: { type: String },
  status: { type: String, enum: ["open", "closed", "on_hold"], default: "open" },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("JobOpening", jobOpeningSchema);
