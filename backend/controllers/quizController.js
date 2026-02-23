const Quiz = require("../models/Quiz");
const User = require("../models/User");

// Get quiz by lesson
exports.getQuizByLesson = async (req, res) => {
  try {
    const quiz = await Quiz.findOne({ lessonId: req.params.lessonId });
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Submit quiz answers
exports.submitQuiz = async (req, res) => {
  try {
    const { userId, answers, quizId } = req.body;
    const quiz = await Quiz.findById(quizId);

    let score = 0;
    quiz.questions.forEach((q, index) => {
      if (answers[index] === q.correctOption) score += 20; // 20 points per correct
    });

    const user = await User.findById(userId);
    user.points += score;

    // Badge logic
    if (user.points >= 100 && !user.badges.includes("Eco Beginner")) {
      user.badges.push("Eco Beginner");
    }

    await user.save();

    res.json({ score, points: user.points, badges: user.badges });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};