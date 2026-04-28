const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const Document = require("../models/Document");
const fs = require("fs");

// ✅ UPLOAD
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const { email } = req.body;

    const newDoc = new Document({
      filename: req.file.originalname,
      filepath: req.file.filename,
      uploadedBy: email, // ✅ FIXED
      sharedWith: [],
    });

    await newDoc.save();

    res.json({ message: "Uploaded successfully" });
  } catch (err) {
    console.log(err);
  }
});

// ✅ GET USER FILES
router.get("/documents/:email", async (req, res) => {
  try {
    const docs = await Document.find({
      uploadedBy: req.params.email,
    });
    res.json(docs);
  } catch (err) {
    res.status(500).json(err);
  }
});

// ✅ DELETE
router.delete("/delete/:id", async (req, res) => {
  try {
    const { email } = req.body;

    const doc = await Document.findById(req.params.id);

    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }

    // 🔐 OWNER CHECK
    if (doc.uploadedBy !== email) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // delete file
    const filePath = `uploads/${doc.filepath}`;
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // delete DB entry
    await Document.findByIdAndDelete(req.params.id);

    res.json({ message: "Deleted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  }
});

// ✅ SHARE
router.post("/share/:id", async (req, res) => {
  try {
    const { email } = req.body;

    const doc = await Document.findById(req.params.id);

    if (!doc) return res.status(404).json({ message: "Not found" });

    if (!doc.sharedWith.includes(email)) {
      doc.sharedWith.push(email);
    }

    await doc.save();

    res.json({ message: "Shared successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

// ✅ GET SHARED FILES
router.get("/shared/:email", async (req, res) => {
  try {
    const email = req.params.email;

    // 📥 Shared WITH me
    const sharedWithMe = await Document.find({
      sharedWith: email
    });

    // 📤 Shared BY me (🔥 FIXED QUERY)
    const sharedByMe = await Document.find({
      uploadedBy: email,
      sharedWith: { $exists: true }
    });

    // 🔥 FILTER only actually shared docs
    const filteredSharedByMe = sharedByMe.filter(
      (doc) => doc.sharedWith && doc.sharedWith.length > 0
    );

    res.json({
      sharedWithMe,
      sharedByMe: filteredSharedByMe
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching shared files" });
  }
});

router.post("/remove-share/:id", async (req, res) => {
  try {
    const { email } = req.body;

    const doc = await Document.findById(req.params.id);

    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }

    console.log("Before:", doc.sharedWith);

    // 🔥 robust removal
    doc.sharedWith = doc.sharedWith.filter(
      (userEmail) => userEmail.trim() !== email.trim()
    );

    console.log("After:", doc.sharedWith);

    await doc.save();

    res.json({ message: "Access removed successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to remove access" });
  }
});

router.get("/profile/:email", async (req, res) => {
  try {
    const email = req.params.email;

    const uploaded = await Document.find({ uploadedBy: email });

    const sharedDocs = await Document.find({
      uploadedBy: email
    });

    // 🔥 count only if sharedWith is not empty
    const sharedCount = sharedDocs.filter(
      (doc) => doc.sharedWith && doc.sharedWith.length > 0
    ).length;

    res.json({
      totalUploads: uploaded.length,
      totalShared: sharedCount
    });

  } catch (err) {
    res.status(500).json(err);
  }
});



module.exports = router;