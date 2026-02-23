const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema({
  lessonId: { type: mongoose.Schema.Types.ObjectId, ref: "Lesson" },
  questions: [
    {
      question: String,
      options: [String],
      correctOption: Number, // index of correct option
    },
  ],
});

module.exports = mongoose.model("Quiz", quizSchema);