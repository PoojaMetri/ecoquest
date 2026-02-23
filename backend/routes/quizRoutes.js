const express = require("express");
const router = express.Router();
const { getQuizByLesson, submitQuiz } = require("../controllers/quizController");

router.get("/:lessonId", getQuizByLesson);
router.post("/submit", submitQuiz);

module.exports = router;