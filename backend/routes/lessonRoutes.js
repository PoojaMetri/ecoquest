const express = require("express");
const router = express.Router();
const { getLessons, addLesson } = require("../controllers/lessonController");

router.get("/", getLessons);
router.post("/", addLesson);

module.exports = router;