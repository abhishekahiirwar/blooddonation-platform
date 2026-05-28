const BloodRequest = require("../models/BloodRequest");

// ✅ CREATE REQUEST
exports.createRequest = async (req, res) => {
  try {
    const {
      patientName,
      bloodGroup,
      hospital,
      city,
      attenderName,
      attenderPhone,
      urgency,
      location
    } = req.body;

    const request = await BloodRequest.create({
      patientName,
      bloodGroup,
      hospital,
      city,
      attenderName,
      attenderPhone,
      urgency,
      location,
      acceptedDonors: [],
      status: "pending"
    });

    res.json(request);

  } catch (err) {
    res.status(500).json({ message: "Error creating request" });
  }
};

// ✅ ACCEPT REQUEST
exports.acceptRequest = async (req, res) => {
  try {
    const request = await BloodRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (request.acceptedDonors.includes(req.body.donorPhone)) {
      return res.status(400).json({
        message: "Already accepted"
      });
    }

    request.acceptedDonors.push(req.body.donorPhone);

    request.status = "in_progress";

    await request.save();

    res.json(request);

  } catch {
    res.status(500).json({
      message: "Error accepting request"
    });
  }
};

// ✅ PUBLIC REQUESTS
exports.getPublicRequests = async (req, res) => {
  try {

    const requests = await BloodRequest.find({
      status: {
        $in: ["approved", "in_progress"]
      }
    }).sort({ createdAt: -1 });

    res.json(requests);

  } catch {
    res.status(500).json({
      message: "Error fetching requests"
    });
  }
};