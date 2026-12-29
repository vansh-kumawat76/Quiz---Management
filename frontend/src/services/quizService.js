import api from "./api";

// Get all quizzes
export const getAllQuizzes = async () => {
    const response = await api.get("/quiz/get");
    return response.data;
};

// Create quiz
export const createQuiz = async (quizData) => {
    const response = await api.post("/quiz", quizData);
    return response.data;
};

// Get single quiz
export const getSingleQuiz = async (id) => {
    const response = await api.get(`/quiz/${id}`);
    return response.data;
};

// Update quiz
export const updateQuiz = async (id, quizData) => {
    const response = await api.put(`/quiz/${id}`, quizData);
    return response.data;
};

// Delete quiz
export const deleteQuiz = async (id) => {
    const response = await api.delete(`/quiz/${id}`);
    return response.data;
};

// Get quiz statistics
export const getQuizStatistics = async () => {
    const response = await api.get("/quiz-set/statistics");
    return response.data;
};

// ================= QUIZ SET APIs =================

// Get all QuizSets
export const getAllQuizSets = async () => {
    const response = await api.get("/quiz-set/get");
    return response.data;
};

// Create QuizSet
export const createQuizSet = async (quizData) => {
    const response = await api.post("/quiz-set", quizData);
    return response.data;
};

// Update QuizSet
export const updateQuizSet = async (id, quizData) => {
    const response = await api.put(`/quiz-set/${id}`, quizData);
    return response.data;
};

// Delete QuizSet
export const deleteQuizSet = async (id) => {
    const response = await api.delete(`/quiz-set/${id}`);
    return response.data;
};

// Publish QuizSet
export const publishQuizSet = async (id) => {
    const response = await api.put(`/quiz-set/publish/${id}`);
    return response.data;
};

// Unpublish QuizSet
export const unpublishQuizSet = async (id) => {
    const response = await api.put(`/quiz-set/unpublish/${id}`);
    return response.data;
};

// Get Quiz Performance Reports
export const getQuizPerformanceReports = async () => {
    const response = await api.get("/quiz-set/performance-reports");
    return response.data;
};