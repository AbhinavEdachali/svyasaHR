const mongoose = require("mongoose");

const onboardingSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  stepsCompleted: [{ type: String }],
  status: { type: String, enum: ["not_started", "in_progress", "completed"], default: "not_started" },
  startDate: { type: Date },
  completionDate: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Onboarding", onboardingSchema);
