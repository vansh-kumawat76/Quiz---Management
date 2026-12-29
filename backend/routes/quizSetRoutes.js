
const express = require("express");
const router = express.Router();

const {
    createQuizSet,
    getAllQuizSets,
    updateQuizSet,
    deleteQuizSet,
    publishQuizSet,
    unpublishQuizSet
} = require("../Controller/quizSetController");

const {
    getQuizStatistics,
    getQuizPerformanceReports
} = require("../Controller/quizStatsController");

const authMiddleware = require("../middleware/auth");
const hasPermission = require("../middleware/permissionMiddleware");
const PERMISSIONS = require("../config/permissions");

// Create Quiz
router.post(
    "/",
    authMiddleware,
    hasPermission(PERMISSIONS.Question_create),
    createQuizSet
);

// Get All Quizzes
router.get(
    "/get",
    authMiddleware,
    hasPermission(PERMISSIONS.Question_read),
    getAllQuizSets
);

// Update Quiz
router.put(
    "/:id",
    authMiddleware,
    hasPermission(PERMISSIONS.Question_update),
    updateQuizSet
);

// Delete Quiz
router.delete(
    "/:id",
    authMiddleware,
    hasPermission(PERMISSIONS.Question_delete),
    deleteQuizSet
);

// Publish Quiz
router.put(
    "/publish/:id",
    authMiddleware,
    hasPermission(PERMISSIONS.Question_update),
    publishQuizSet
);

// Unpublish Quiz
router.put(
    "/unpublish/:id",
    authMiddleware,
    hasPermission(PERMISSIONS.Question_update),
    unpublishQuizSet
);

// Quiz Statistics
router.get(
    "/statistics",
    authMiddleware,
    hasPermission(PERMISSIONS.Question_read),
    getQuizStatistics
);

// Quiz Performance Reports
router.get(
    "/performance-reports",
    authMiddleware,
    hasPermission(PERMISSIONS.Question_read),
    getQuizPerformanceReports
);

module.exports = router;
