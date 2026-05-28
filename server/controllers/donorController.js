const Donor = require("../models/Donor");

exports.registerDonor = async (req, res) => {
  const donor = await Donor.create(req.body);
  res.json(donor);
};

exports.getEligibleDonors = async (req, res) => {
  const donors = await Donor.find({
    bloodGroup: req.params.bloodGroup,
    city: req.params.city,
    active: true
  });
  res.json(donors);
};