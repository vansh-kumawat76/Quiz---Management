
const express = require("express");
const router = express.Router();

const {
    getPublishedQuizSets,
} = require("../Controller/quizSetController");

const {
    getPublicQuizQuestions,
    submitQuiz,
    getQuizResultHistory,
} = require("../Controller/quizController");

// Get all published quizzes
router.get("/get", getPublishedQuizSets);

// Get questions of a specific published quiz
router.get("/questions/:quizId", getPublicQuizQuestions);

// Submit quiz and calculate result
router.post("/submit/:quizId", submitQuiz);

router.get("/history", getQuizResultHistory);
module.exports = router;
