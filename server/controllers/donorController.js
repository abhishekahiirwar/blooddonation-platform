const Donor = require("../models/Donor");

// REGISTER DONOR
exports.registerDonor = async (req, res) => {
  try {
    const { name, bloodGroup, city, phone, lastDonationDate } = req.body;

    if (!name || !bloodGroup || !city || !phone) {
      return res.status(400).json({
        message: "Name, blood group, city, and phone are required",
      });
    }

    const existing = await Donor.findOne({ phone: phone.trim() });
    if (existing) {
      return res.status(409).json({
        message: "A donor with this phone number is already registered",
      });
    }

    const donor = await Donor.create({
      name: name.trim(),
      bloodGroup,
      city: city.trim(),
      phone: phone.trim(),
      lastDonationDate: lastDonationDate || null,
    });

    res.status(201).json({
      success: true,
      message: "Donor registered successfully",
      donor,
      eligibleNow: donor.isEligibleToDonate(),
    });
  } catch (err) {
    console.error(err);
    if (err.code === 11000) {
      return res.status(409).json({
        message: "A donor with this phone number is already registered",
      });
    }
    res.status(500).json({
      message: "Error registering donor",
    });
  }
};

// GET ELIGIBLE DONORS BY BLOOD GROUP & CITY
exports.getEligibleDonors = async (req, res) => {
  try {
    const { bloodGroup, city } = req.params;

    const donors = await Donor.find({
      bloodGroup,
      city: { $regex: city.trim(), $options: "i" },
      active: true,
    });

    // Only return donors who have completed the 90-day cooldown
    const eligibleDonors = donors.filter((d) => d.isEligibleToDonate());

    res.json(eligibleDonors);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Error fetching eligible donors",
    });
  }
};
