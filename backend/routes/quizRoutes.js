const express = require('express');
const { createQuiz, getAllQuiz, getOneQuiz, updateQuiz, deleteQuiz } = require('../Controller/quizController');
const authMiddleware = require("../middleware/auth");
const hasPermission = require("../middleware/permissionMiddleware");
const PERMISSIONS = require("../config/permissions");
const router = express.Router();

router.post("/", authMiddleware,hasPermission(PERMISSIONS.Question_create), createQuiz);
router.get("/get",authMiddleware,hasPermission(PERMISSIONS.Question_read),getAllQuiz);
router.get('/:id',authMiddleware,hasPermission(PERMISSIONS.Question_read), getOneQuiz);
router.put('/:id',authMiddleware,hasPermission(PERMISSIONS.Question_update), updateQuiz);
router.delete('/:id',authMiddleware,hasPermission(PERMISSIONS.Question_delete), deleteQuiz);
module.exports = router;