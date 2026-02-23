const Challenge = require("../models/Challenge");
const User = require("../models/User");

// Get all challenges
exports.getChallenges = async (req, res) => {
  try {
    const challenges = await Challenge.find();
    res.json(challenges);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Submit challenge
exports.submitChallenge = async (req, res) => {
  try {
    const { userId, challengeId, proof } = req.body;

    const challenge = await Challenge.findById(challengeId);

    challenge.submissions.push({ userId, proof, approved: true }); // admin approval logic can be added
    await challenge.save();

    const user = await User.findById(userId);
    user.points += challenge.points;
    await user.save();

    res.json({ msg: "Challenge submitted", points: user.points });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};