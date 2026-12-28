
const QuizSet = require("../Model/QuizSet");
const Quiz = require("../Model/quize");

async function createQuizSet(req, res) {
    try {
        const { title, description, durationMinutes } = req.body;

        const quiz = await QuizSet.create({
            title,
            description,
            durationMinutes
        });

        return res.status(201).json({
            success: true,
            message: "Quiz created successfully.",
            quiz
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function getAllQuizSets(req, res) {
    try {
        const quizzes = await QuizSet.find();

        return res.status(200).json({
            success: true,
            message: "All quizzes fetched successfully.",
            quizzes
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// Update Quiz
async function updateQuizSet(req, res) {
    try {
        const { id } = req.params;
        const { title, description, durationMinutes } = req.body;

        const quiz = await QuizSet.findByIdAndUpdate(
            id,
            {
                title,
                description,
                durationMinutes
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: "Quiz not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Quiz updated successfully.",
            quiz
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// Delete Quiz and its Questions
async function deleteQuizSet(req, res) {
    try {
        const { id } = req.params;

        const quiz = await QuizSet.findById(id);

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: "Quiz not found."
            });
        }

        await Quiz.deleteMany({ quizId: id });
        await QuizSet.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Quiz and its questions deleted successfully."
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// Publish Quiz
async function publishQuizSet(req, res) {
    try {
        const { id } = req.params;

        const quiz = await QuizSet.findByIdAndUpdate(
            id,
            { isPublished: true },
            { new: true, runValidators: true }
        );

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: "Quiz not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Quiz published successfully.",
            quiz
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// Unpublish Quiz
async function unpublishQuizSet(req, res) {
    try {
        const { id } = req.params;

        const quiz = await QuizSet.findByIdAndUpdate(
            id,
            { isPublished: false },
            { new: true, runValidators: true }
        );

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: "Quiz not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Quiz unpublished successfully.",
            quiz
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// Get Published Quizzes
async function getPublishedQuizSets(req, res) {
    try {
        const quizzes = await QuizSet.find({
            isPublished: true
        }).select("title description durationMinutes");

        return res.status(200).json({
            success: true,
            message: "Published quizzes fetched successfully.",
            quizzes
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = {
    createQuizSet,
    getAllQuizSets,
    updateQuizSet,
    deleteQuizSet,
    publishQuizSet,
    unpublishQuizSet,
    getPublishedQuizSets
};
