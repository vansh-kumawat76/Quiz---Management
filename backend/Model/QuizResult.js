
const mongoose = require("mongoose");

const quizResultSchema = new mongoose.Schema(
    {
        quizId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "QuizSet",
            required: true
        },

        totalQuestions: {
            type: Number,
            required: true
        },

        attemptedQuestions: {
            type: Number,
            required: true
        },

        correctAnswers: {
            type: Number,
            required: true
        },

        wrongAnswers: {
            type: Number,
            required: true
        },

        unanswered: {
            type: Number,
            required: true
        },

        score: {
            type: Number,
            required: true
        },

        review: [
            {
                questionId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Quiz",
                    required: true
                },

                question: {
                    type: String,
                    required: true
                },

                options: {
                    type: [String],
                    required: true
                },

                selectedIndex: {
                    type: Number,
                    default: null
                },

                correctIndex: {
                    type: Number,
                    required: true
                },

                isCorrect: {
                    type: Boolean,
                    required: true
                },

                isAttempted: {
                    type: Boolean,
                    required: true
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("QuizResult", quizResultSchema);
