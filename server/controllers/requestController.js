const BloodRequest = require("../models/BloodRequest");


// ===============================
// CREATE REQUEST
// ===============================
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

    const request =
      await BloodRequest.create({

        patientName,
        bloodGroup,
        hospital,
        city,

        attenderName,
        attenderPhone,

        urgency,
        location,

        status: "pending"

      });

    res.status(201).json(request);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message: "Error creating request"
    });

  }
};


// ===============================
// ACCEPT REQUEST
// ===============================
exports.acceptRequest = async (req, res) => {

  try {

    const request =
      await BloodRequest.findById(
        req.params.id
      );

    if (!request) {

      return res.status(404).json({
        message: "Request not found"
      });

    }

    if (
      request.status !== "approved"
    ) {

      return res.status(400).json({
        message:
          "Only approved requests can be accepted"
      });

    }

    request.status =
      "in_progress";

    request.acceptedAt =
      new Date();

    await request.save();

    res.json({
      success: true,
      message:
        "Request accepted successfully",
      request
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message:
        "Error accepting request"
    });

  }

};


// ===============================
// DONATION COMPLETED
// ===============================
exports.completeDonation =
  async (req, res) => {

  try {

    const request =
      await BloodRequest.findById(
        req.params.id
      );

    if (!request) {

      return res.status(404).json({
        message:
          "Request not found"
      });

    }

    if (
      request.status !==
      "in_progress"
    ) {

      return res.status(400).json({
        message:
          "Request must be in progress"
      });

    }

    request.status =
      "completed";

    request.completedAt =
      new Date();

    await request.save();

    res.json({
      success: true,
      message:
        "Donation marked as completed",
      request
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message:
        "Error completing donation"
    });

  }

};


// ===============================
// PUBLIC REQUESTS
// ===============================
exports.getPublicRequests =
  async (req, res) => {

  try {

    const requests =
      await BloodRequest.find({

        status: {
          $in: [
            "approved",
            "in_progress",
            "completed"
          ]
        }

      }).sort({
        createdAt: -1
      });

    res.json(requests);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message:
        "Error fetching requests"
    });

  }

};