const mongoose = require("mongoose");

const docSchema = new mongoose.Schema({
  filename: String,
  filepath: String,
  uploadedBy: String,
  sharedWith: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Document", docSchema);