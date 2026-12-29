const router = require("express").Router();

const {
  getAllRequests,
  updateStatus,
  loginAdmin
} = require("../controllers/adminController");

const auth = require("../middleware/auth");

// 🔐 Login
router.post("/login", loginAdmin);
router.post("/demo-login", demoLogin);


// 🔒 Protected routes
router.get("/requests", auth, getAllRequests);
router.post("/status/:id", auth, updateStatus);

module.exports = router;
