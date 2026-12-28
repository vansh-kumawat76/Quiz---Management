const mongoose = require('mongoose');

const quizSchema = mongoose.Schema({
    quizId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "QuizSet",
        required : true
    },
    questions : {
        type : String,
        required : true,
    },
     options : {
        type : [String],
        required : true,
        validate : {
            validator : (arr) => arr.length ===4,
            message : "4 options required."
        }
     },
       correctIndex : {
        type : Number,
        required : true,
        min :0,
        max : 3,
        validate : Number.isInteger
       }
})

module.exports = mongoose.model('Quiz', quizSchema);