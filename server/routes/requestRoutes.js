const router = require("express").Router();

const {
  createRequest,
  acceptRequest,
  getPublicRequests
} = require("../controllers/requestController");

// ✅ Public donor requests
router.get("/public", getPublicRequests);

// ✅ Create request
router.post("/create", createRequest);

// ✅ Accept request
router.post("/accept/:id", acceptRequest);

module.exports = router;