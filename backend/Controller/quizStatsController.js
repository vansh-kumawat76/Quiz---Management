
const QuizSet = require("../Model/QuizSet");
const Quiz = require("../Model/quize");
const QuizResult = require("../Model/QuizResult");

// Dashboard Statistics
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

// Quiz Performance Reports
async function getQuizPerformanceReports(req, res) {
    try {
        const reports = await QuizResult.aggregate([
            {
                $group: {
                    _id: "$quizId",
                    totalAttempts: { $sum: 1 },
                    averageScore: { $avg: "$score" },
                    highestScore: { $max: "$score" },
                    lowestScore: { $min: "$score" },
                    totalQuestions: { $avg: "$totalQuestions" }
                }
            },
            {
                $lookup: {
                    from: "quizsets",
                    localField: "_id",
                    foreignField: "_id",
                    as: "quiz"
                }
            },
            {
                $unwind: {
                    path: "$quiz",
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project: {
                    _id: 0,
                    quizId: "$_id",
                    quizTitle: {
                        $ifNull: ["$quiz.title", "Deleted Quiz"]
                    },
                    totalAttempts: 1,
                    averageScore: { $round: ["$averageScore", 2] },
                    highestScore: 1,
                    lowestScore: 1,
                    totalQuestions: { $round: ["$totalQuestions", 0] }
                }
            },
            {
                $sort: {
                    totalAttempts: -1
                }
            }
        ]);

        return res.status(200).json({
            success: true,
            message: "Quiz performance reports fetched successfully.",
            reports
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = {
    getQuizStatistics,
    getQuizPerformanceReports
};
