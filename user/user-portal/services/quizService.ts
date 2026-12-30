
import api from "../lib/axios";

export interface Quiz {
    _id: string;
    title: string;
    description: string;
    durationMinutes: number;
}

export interface Question {
    _id: string;
    questions: string;
    options: string[];
}

interface QuizListResponse {
    success: boolean;
    message: string;
    quizzes: Quiz[];
}

interface QuizQuestionsResponse {
    success: boolean;
    message: string;
    quiz : {
        title : string,
        durationMinutes : number;
    }
    questions: Question[];
}

export const getAllQuizzes = async (): Promise<QuizListResponse> => {
    const response = await api.get<QuizListResponse>("/public-quiz/get");
    return response.data;
};

export const getQuizQuestions = async (
    quizId: string
): Promise<QuizQuestionsResponse> => {
    const response = await api.get<QuizQuestionsResponse>(
        `/public-quiz/questions/${quizId}`
    );

    return response.data;
};


export interface QuestionReview {
    questionId: string;
    question: string;
    options: string[];
    selectedIndex: number | null;
    correctIndex: number;
    isCorrect: boolean;
    isAttempted: boolean;
}

export interface QuizResult {
    totalQuestions: number;
    attemptedQuestions: number;
    correctAnswers: number;
    wrongAnswers: number;
    unanswered: number;
    score: number;
    review: QuestionReview[];
}


interface SubmitQuizResponse {
    success: boolean;
    message: string;
    result: QuizResult;
}

export const submitQuiz = async (
    quizId: string,
    answers: {
        questionId: string;
        selectedIndex: number;
    }[]
): Promise<SubmitQuizResponse> => {
    const response = await api.post<SubmitQuizResponse>(
        `/public-quiz/submit/${quizId}`,
        { answers }
    );

    return response.data;
};


export interface QuizHistory {
    _id: string;
    quizId: {
        _id: string;
        title: string;
    };
    totalQuestions: number;
    attemptedQuestions: number;
    correctAnswers: number;
    wrongAnswers: number;
    unanswered: number;
    score: number;
    createdAt: string;
}

export const getQuizResultHistory = async () => {
    const response = await api.get("/public-quiz/history");

    return response.data;
};
