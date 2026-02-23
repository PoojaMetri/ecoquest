const mongoose = require("mongoose");

const challengeSchema = new mongoose.Schema({
  title: String,
  description: String,
  points: { type: Number, default: 50 },
  submissions: [
    {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      proof: String,
      approved: { type: Boolean, default: false },
    },
  ],
});

module.exports = mongoose.model("Challenge", challengeSchema);