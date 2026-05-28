const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema({
  name: String,
  bloodGroup: String,
  city: String,
  phone: { type: String, unique: true },
  lastDonationDate: Date,
  active: { type: Boolean, default: true }
});

module.exports = mongoose.model("Donor", donorSchema);