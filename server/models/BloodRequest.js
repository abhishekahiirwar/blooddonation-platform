const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  patientName: { type: String, required: true, trim: true },
  bloodGroup: {
    type: String,
    required: true,
    enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
  },
  units: { type: Number, default: 1, min: 1 },
  hospital: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },

  attenderName: { type: String, required: true, trim: true },
  attenderPhone: { type: String, required: true, trim: true },

  urgency: {
    type: String,
    enum: ["emergency", "high", "medium", "normal"],
    default: "high",
  },
  document: String,

  location: {
    lat: Number,
    lng: Number,
  },

  acceptedDonors: [
    {
      name: String,
      phone: String,
      acceptedAt: { type: Date, default: Date.now },
    },
  ],

  status: {
    type: String,
    enum: ["pending", "approved", "in_progress", "completed", "fulfilled"],
    default: "pending",
  },

  acceptedAt: Date,
  completedAt: Date,
  fulfilledAt: Date,

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("BloodRequest", requestSchema);
