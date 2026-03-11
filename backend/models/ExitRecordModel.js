const mongoose = require("mongoose");

const exitRecordSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  resignationDate: { type: Date, required: true },
  lastWorkingDay: { type: Date, required: true },
  reason: { type: String },
  clearanceStatus: { type: String, enum: ["pending", "in_progress", "cleared"], default: "pending" },
  exitInterviewNotes: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ExitRecord", exitRecordSchema);
