const express = require("express");
const router = express.Router();
const multer = require("multer");
const { protect } = require("../middleware/authMiddleware");

const {
  summarizeText,
  summarizeDocument,
  chatbot,
  analyzeImage,
  birjuChat,
  analyzeResume,
} = require("../controllers/aiController");

// Memory storage for uploaded files
const upload = multer({
  storage: multer.memoryStorage(),
});

// Summarization
router.post("/summarize", summarizeText);

router.post(
  "/summarize-document",
  upload.single("document"),
  summarizeDocument,
);

// Chat
router.post("/chat", protect, chatbot);

router.post("/birju", protect, birjuChat);

// Image Analysis
router.post("/analyze", analyzeImage);

// Resume Analysis
router.post("/resume-analyze", protect, upload.single("resume"), analyzeResume);

module.exports = router;
