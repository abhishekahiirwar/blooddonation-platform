const Admin = require("../models/Admin");
const BloodRequest = require("../models/BloodRequest");

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// 🔐 ADMIN LOGIN
exports.loginAdmin = async (req, res) => {

  try {

    const { username, password } = req.body;

    // ✅ Find admin
    const admin = await Admin.findOne({ username });

    // ❌ Admin not found
    if (!admin) {

      return res.status(400).json({
        message: "Invalid username"
      });
    }

    // ✅ Compare password
    const isMatch = await bcrypt.compare(
      password,
      admin.password
    );

    // ❌ Wrong password
    if (!isMatch) {

      return res.status(400).json({
        message: "Invalid password"
      });
    }

    // ❌ Not approved
    if (
      admin.role !== "admin" &&
      admin.role !== "superadmin"
    ) {

      return res.status(403).json({
        message: "Not approved"
      });
    }

    // ✅ Generate JWT
    const token = jwt.sign(
      {
        id: admin._id,
        role: admin.role
      },
      process.env.JWT_SECRET || "secret",
      {
        expiresIn: "1d"
      }
    );

    // ✅ Success
    res.json({
      token,
      role: admin.role
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Login error"
    });
  }
};

// 📊 GET ALL REQUESTS
exports.getAllRequests = async (req, res) => {

  try {

    const requests = await BloodRequest.find()
      .sort({ createdAt: -1 });

    res.json(requests);

  } catch {

    res.status(500).json({
      message: "Error fetching requests"
    });
  }
};

// ✅ UPDATE REQUEST STATUS
exports.updateStatus = async (req, res) => {

  try {

    const { status } = req.body;

    await BloodRequest.findByIdAndUpdate(
      req.params.id,
      { status }
    );

    res.json({
      message: "Status updated"
    });

  } catch {

    res.status(500).json({
      message: "Update failed"
    });
  }
};