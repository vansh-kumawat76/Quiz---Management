
const QuizSet = require("../Model/QuizSet");
const Quiz = require("../Model/quize");
const QuizResult = require("../Model/QuizResult");

async function getQuizStatistics(req, res) {
    try {
        const totalQuizzes = await QuizSet.countDocuments();

        const publishedQuizzes = await QuizSet.countDocuments({
            isPublished: true
        });

        const draftQuizzes = await QuizSet.countDocuments({
            isPublished: false
        });

        const totalQuestions = await Quiz.countDocuments();

        const totalAttempts = await QuizResult.countDocuments();

        return res.status(200).json({
            success: true,
            message: "Quiz statistics fetched successfully.",
            statistics: {
                totalQuizzes,
                publishedQuizzes,
                draftQuizzes,
                totalQuestions,
                totalAttempts
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = {
    getQuizStatistics
};
