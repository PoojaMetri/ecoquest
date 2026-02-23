const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  content: { type: String, required: true },
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz" },
});

module.exports = mongoose.model("Lesson", lessonSchema);