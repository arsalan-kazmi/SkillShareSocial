const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const { getSuggestedUsers } = require("../controllers/matchController");

// AI Smart User Matching
router.get("/suggestions", protect, getSuggestedUsers);

module.exports = router;
