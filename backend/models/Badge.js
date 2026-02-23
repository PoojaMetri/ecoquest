const mongoose = require("mongoose");

const badgeSchema = new mongoose.Schema({
  name: String,
  pointsRequired: Number,
});

module.exports = mongoose.model("Badge", badgeSchema);