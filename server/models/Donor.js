const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  bloodGroup: {
    type: String,
    required: true,
    enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
  },
  city: { type: String, required: true, trim: true },
  phone: { type: String, required: true, unique: true, trim: true },
  lastDonationDate: { type: Date, default: null },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

// Helper: check if 90 days have passed since last whole blood donation
donorSchema.methods.isEligibleToDonate = function () {
  if (!this.lastDonationDate) return true;
  const daysSince =
    (Date.now() - new Date(this.lastDonationDate).getTime()) /
    (1000 * 60 * 60 * 24);
  return daysSince >= 90;
};

module.exports = mongoose.model("Donor", donorSchema);
