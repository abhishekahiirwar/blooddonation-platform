const router = require("express").Router();

const {
  createRequest,
  acceptRequest,
  completeDonation,
  getPublicRequests
} = require("../controllers/requestController");

// Public requests for donors
router.get("/public", getPublicRequests);

// Create request
router.post("/create", createRequest);

// Donor accepts request
router.post("/accept/:id", acceptRequest);

// Donor marks donation completed
router.post("/complete/:id", completeDonation);

module.exports = router;