const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({
  application: { type: mongoose.Schema.Types.ObjectId, ref: "Application", required: true },
  interviewer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  scheduleDate: { type: Date, required: true },
  status: { type: String, enum: ["scheduled", "completed", "cancelled", "rescheduled"], default: "scheduled" },
  feedback: { type: String },
  score: { type: Number, min: 1, max: 10 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Interview", interviewSchema);
