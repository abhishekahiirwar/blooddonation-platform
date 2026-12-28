const Admin = require("../models/Admin");
const BloodRequest = require("../models/BloodRequest");

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const URGENCY_RANK = {
  emergency: 1,
  high: 2,
  medium: 3,
  normal: 4,
};

// ADMIN LOGIN
exports.loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required",
      });
    }

    const admin = await Admin.findOne({ username: username.trim() });

    if (!admin) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    if (admin.role !== "admin" && admin.role !== "superadmin") {
      return res.status(403).json({
        message: "Not approved",
      });
    }

    const token = jwt.sign(
      {
        id: admin._id,
        role: admin.role,
      },
      process.env.JWT_SECRET || "secret",
      {
        expiresIn: "1d",
      }
    );

    res.json({
      token,
      role: admin.role,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Login error",
    });
  }
};

// 1-CLICK DEMO ADMIN LOGIN (FOR RECRUITERS / TESTING)
exports.demoLogin = async (req, res) => {
  try {
    const token = jwt.sign(
      {
        id: "demo-admin",
        role: "admin",
        isDemo: true,
      },
      process.env.JWT_SECRET || "secret",
      {
        expiresIn: "2h",
      }
    );

    res.json({
      token,
      role: "admin",
      isDemo: true,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Demo login error",
    });
  }
};

// GET ALL REQUESTS (URGENCY-SORTED)
exports.getAllRequests = async (req, res) => {
  try {
    const requests = await BloodRequest.find().sort({ createdAt: -1 });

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
    res.status(500).json({
      message: "Error fetching requests",
    });
  }
};

// UPDATE REQUEST STATUS
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const request = await BloodRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: "Request not found",
      });
    }

    const allowedStatuses = [
      "pending",
      "approved",
      "in_progress",
      "completed",
      "fulfilled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status",
      });
    }

    request.status = status;

    if (status === "pending") {
      request.acceptedAt = undefined;
      request.completedAt = undefined;
      request.fulfilledAt = undefined;
    } else if (status === "fulfilled") {
      request.fulfilledAt = new Date();
    }

    await request.save();

    res.json({
      message: "Status updated successfully",
      request,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Update failed",
    });
  }
};
