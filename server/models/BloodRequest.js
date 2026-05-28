const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  patientName: String,
  bloodGroup: String,
  units: Number,
  hospital: String,
  city: String,

  attenderName: String,
  attenderPhone: String,

  urgency: String,
  document: String,

  location: {
    lat: Number,
    lng: Number
  },

  acceptedDonors: [String],
  status: {
    type: String,
    default: "pending" // pending | approved | in_progress | fulfilled
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("BloodRequest", requestSchema);