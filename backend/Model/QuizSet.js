const mongoose = require("mongoose");

const quizSetSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        durationMinutes: {
            type: Number,
            required: true,
            min: 1
        },

        isPublished: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("QuizSet", quizSetSchema);