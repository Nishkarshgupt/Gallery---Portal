// routes/upload.routes.js

const express = require("express");
const router = express.Router();
const Upload = require("../models/upload.model");
const upload = require("../middlewares/upload.middleware");
const imagekit = require("../services/imagekit.service");

// ✅ POST API (Upload File)
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const { title, category } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "File is required",
      });
    }

    // Upload to ImageKit
    const result = await imagekit.upload({
      file: req.file.buffer,
      fileName: req.file.originalname + Date.now(),
      folder: "Gallery-Project/images"
    });

    const newFile = await Upload.create({
      title,
      category,
      fileUrl: result.url,
      fileType: req.file.mimetype,
    });

    return res.status(201).json({
      success: true,
      message: "File uploaded successfully",
      data: newFile,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Upload failed",
      error: error.message,
    });
  }
});

// ✅ GET API (Fetch Files)
router.get("/files", async (req, res) => {
  try {
    const files = await Upload.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: files.length,
      data: files,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch files",
      error: error.message,
    });
  }
});

module.exports = router;