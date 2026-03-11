const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  candidate: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  job: { type: mongoose.Schema.Types.ObjectId, ref: "JobOpening", required: true },
  status: { 
    type: String, 
    enum: ["applied", "screening", "interview", "offered", "hired", "rejected"], 
    default: "applied" 
  },
  resumeLink: { type: String },
  coverLetter: { type: String },
  appliedAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Application", applicationSchema);
