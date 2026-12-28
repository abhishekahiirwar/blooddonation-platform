const BloodRequest = require("../models/BloodRequest");

// Map: which recipient blood groups a donor can donate TO
const COMPATIBLE_RECIPIENTS = {
  "O-": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
  "O+": ["O+", "A+", "B+", "AB+"],
  "A-": ["A-", "A+", "AB-", "AB+"],
  "A+": ["A+", "AB+"],
  "B-": ["B-", "B+", "AB-", "AB+"],
  "B+": ["B+", "AB+"],
  "AB-": ["AB-", "AB+"],
  "AB+": ["AB+"],
};

const URGENCY_RANK = {
  emergency: 1,
  high: 2,
  medium: 3,
  normal: 4,
};

// ===============================
// CREATE REQUEST
// ===============================
exports.createRequest = async (req, res) => {
  try {
    const {
      patientName,
      bloodGroup,
      units,
      hospital,
      city,
      attenderName,
      attenderPhone,
      urgency,
      location,
    } = req.body;

    const request = await BloodRequest.create({
      patientName,
      bloodGroup,
      units: units || 1,
      hospital,
      city,
      attenderName,
      attenderPhone,
      urgency: urgency?.toLowerCase() || "high",
      location,
      status: "pending",
    });

    res.status(201).json(request);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating request" });
  }
};

// ===============================
// ACCEPT REQUEST
// ===============================
exports.acceptRequest = async (req, res) => {
  try {
    const request = await BloodRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (request.status !== "approved") {
      return res
        .status(400)
        .json({ message: "Only approved requests can be accepted" });
    }

    const { donorName, donorPhone } = req.body || {};
    if (donorName && donorPhone) {
      request.acceptedDonors.push({
        name: donorName,
        phone: donorPhone,
        acceptedAt: new Date(),
      });
    }

    request.status = "in_progress";
    request.acceptedAt = new Date();
    await request.save();

    res.json({
      success: true,
      message: "Request accepted successfully",
      request,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error accepting request" });
  }
};

// ===============================
// DONATION COMPLETED
// ===============================
exports.completeDonation = async (req, res) => {
  try {
    const request = await BloodRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (request.status !== "in_progress") {
      return res
        .status(400)
        .json({ message: "Request must be in progress" });
    }

    request.status = "completed";
    request.completedAt = new Date();
    await request.save();

    res.json({
      success: true,
      message: "Donation marked as completed",
      request,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error completing donation" });
  }
};

// ===============================
// PUBLIC REQUESTS (FILTERABLE & URGENCY-SORTED)
// ===============================
exports.getPublicRequests = async (req, res) => {
  try {
    const { city, donorBloodGroup } = req.query;

    const filter = {
      status: { $in: ["approved", "in_progress", "completed"] },
    };

    if (city && city.trim()) {
      filter.city = { $regex: city.trim(), $options: "i" };
    }

    if (donorBloodGroup && COMPATIBLE_RECIPIENTS[donorBloodGroup]) {
      filter.bloodGroup = { $in: COMPATIBLE_RECIPIENTS[donorBloodGroup] };
    }

    const requests = await BloodRequest.find(filter).sort({ createdAt: -1 });

    // Sort emergency requests to the top, then newest first
    requests.sort((a, b) => {
      const rankDiff =
        (URGENCY_RANK[a.urgency?.toLowerCase()] || 5) -
        (URGENCY_RANK[b.urgency?.toLowerCase()] || 5);
      if (rankDiff !== 0) return rankDiff;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching requests" });
  }
};
