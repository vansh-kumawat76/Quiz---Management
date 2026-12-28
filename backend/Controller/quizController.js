const Quiz = require("../Model/quize.js");
const QuizSet = require("../Model/QuizSet");
const QuizResult = require("../Model/QuizResult");
async function createQuiz(req,res) {
    try {
   const { quizId, questions, options, correctIndex } = req.body;
    console.log(">>>>>>>>",quizId, questions,options,correctIndex);

    const createQuiz = await Quiz.create({
        quizId,
        questions,
        options,
        correctIndex
    })
    console.log(">>>>>>>>>>>",createQuiz);

   return res.status(201).json({
        success : true,
        message : "Quiz created successfully.",
        createQuiz
    })
}
catch(error) {
   return res.status(500).json({
    success : false,
    message : error.message,
   })
}
}

async function getAllQuiz(req, res) {
    try {
        const { quizId } = req.query;

        const filter = quizId ? { quizId } : {};

        const questions = await Quiz.find(filter).select(
            "quizId questions options correctIndex"
        );

        return res.status(200).json({
            success: true,
            message: "Get All Quiz.",
            questions
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function getOneQuiz(req, res) {
    try {
        const { id } = req.params;

        const existQuiz = await Quiz.findById(id).select(
            "questions options"
        );

        if (!existQuiz) {
            return res.status(404).json({
                success: false,
                message: "Quiz not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Quiz fetched successfully.",
            existQuiz
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function updateQuiz(req, res) {
    try {
        const { id } = req.params;
        const { questions, options, correctIndex } = req.body;

        const updatedQuiz = await Quiz.findByIdAndUpdate(
            id,
            {
                questions,
                options,
                correctIndex
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedQuiz) {
            return res.status(404).json({
                success: false,
                message: "Quiz not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Quiz updated successfully.",
            updatedQuiz
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


async function deleteQuiz(req, res) {
    try {
        const { id } = req.params;

        const deletedQuiz = await Quiz.findByIdAndDelete(id);

        if (!deletedQuiz) {
            return res.status(404).json({
                success: false,
                message: "Quiz not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Quiz deleted successfully.",
            deletedQuiz
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function getPublicQuizQuestions(req, res) {
    try {
        const { quizId } = req.params;

        // Check whether quiz exists and is published
        const quizSet = await QuizSet.findOne({
            _id: quizId,
            isPublished: true
        });

        if (!quizSet) {
            return res.status(404).json({
                success: false,
                message: "Published quiz not found."
            });
        }

        // Fetch questions without correct answers
        const questions = await Quiz.find({
            quizId: quizId
        }).select("questions options");

        return res.status(200).json({
            success: true,
            message: "Quiz questions fetched successfully.",
            quiz : {
              title : quizSet.title,
              durationMinutes : quizSet.durationMinutes
            },
            questions
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


async function submitQuiz(req, res) {
    try {
        const { quizId } = req.params;
        const { answers } = req.body;

        // Check published quiz
        const quizSet = await QuizSet.findOne({
            _id: quizId,
            isPublished: true
        });

        if (!quizSet) {
            return res.status(404).json({
                success: false,
                message: "Published quiz not found."
            });
        }

        if (!Array.isArray(answers)) {
            return res.status(400).json({
                success: false,
                message: "Answers must be an array."
            });
        }

        // Fetch questions from database
        const questions = await Quiz.find({ quizId });

        let correctAnswers = 0;
        let attemptedQuestions = 0;

        // Question-wise review
        const review = questions.map((question) => {
            const userAnswer = answers.find(
                (answer) =>
                    answer.questionId === question._id.toString()
            );

            const selectedIndex =
                userAnswer &&
                Number.isInteger(userAnswer.selectedIndex) &&
                userAnswer.selectedIndex >= 0 &&
                userAnswer.selectedIndex < question.options.length
                    ? userAnswer.selectedIndex
                    : null;

            const isAttempted = selectedIndex !== null;

            const isCorrect =
                isAttempted &&
                selectedIndex === question.correctIndex;

            if (isAttempted) {
                attemptedQuestions++;
            }

            if (isCorrect) {
                correctAnswers++;
            }

            return {
                questionId: question._id,
                question: question.questions,
                options: question.options,
                selectedIndex,
                correctIndex: question.correctIndex,
                isCorrect,
                isAttempted
            };
        });

        const totalQuestions = questions.length;
        const wrongAnswers = attemptedQuestions - correctAnswers;
        const unanswered = totalQuestions - attemptedQuestions;

        const score = totalQuestions > 0
            ? Math.round((correctAnswers / totalQuestions) * 100)
            : 0;

            const savedResult = await QuizResult.create({
                quizId,
                totalQuestions,
                attemptedQuestions,
                correctAnswers,
                wrongAnswers,
                unanswered,
                score,
                review
            })

        return res.status(200).json({
            success: true,
            message: "Quiz submitted successfully.",
            result: {
                _id : savedResult._id,
                totalQuestions,
                attemptedQuestions,
                correctAnswers,
                wrongAnswers,
                unanswered,
                score,
                review,
                createdAt : savedResult.createdAt
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function getQuizResultHistory(req,res) {
    try {
        const results = await QuizResult.find()
        .populate("quizId", "title")
        .sort({createdAt:-1});

        return res.status(200).json({
            success : true,
            message : "Quiz result history fetched successfully.",
            results
        });
    }
    catch(error) {
        return res.status(500).json({
            success : false,
            message : error.message
        });
    }
}

module.exports = {
    createQuiz,
    getAllQuiz,
    getOneQuiz,
    updateQuiz,
    deleteQuiz,
    getPublicQuizQuestions,
    submitQuiz,
    getQuizResultHistory
}