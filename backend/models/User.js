const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  points: { type: Number, default: 0 },
  badges: [{ type: String }],
});

module.exports = mongoose.model("User", userSchema);