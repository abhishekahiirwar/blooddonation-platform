const router = require("express").Router();

const {
  getAllRequests,
  updateStatus,
  loginAdmin,
  demoLogin,
} = require("../controllers/adminController");

const auth = require("../middleware/auth");

// Auth routes
router.post("/login", loginAdmin);
router.post("/demo-login", demoLogin);

// Protected routes
router.get("/requests", auth, getAllRequests);
router.post("/status/:id", auth, updateStatus);

module.exports = router;
