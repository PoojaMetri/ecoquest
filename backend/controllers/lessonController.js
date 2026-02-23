const Lesson = require("../models/Lesson");

// Get all lessons
exports.getLessons = async (req, res) => {
  try {
    const lessons = await Lesson.find();
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Add new lesson
exports.addLesson = async (req, res) => {
  try {
    const lesson = await Lesson.create(req.body);
    res.json(lesson);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};