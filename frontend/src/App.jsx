
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Questions from "./pages/questions/Questions";
import CreateQuestion from "./pages/questions/CreateQuestion";
import EditQuestion from "./pages/questions/EditQuestion";
import Login from "./pages/Login";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/layout/AdminLayout";

import Dashboard from "./pages/dashboard/Dashboard";
import Quizzes from "./pages/quizzes/Quizzes";
import CreateQuiz from "./pages/quizzes/CreateQuiz";
import ManageQuestions from "./pages/quizzes/ManageQuestions";
import EditQuiz from "./pages/quizzes/EditQuiz";
import PreviewQuiz from "./pages/quizzes/PreviewQuiz";
import QuizReports from "./pages/reports/QuizReports";
function App() {
    return (
        <BrowserRouter>
            <ToastContainer position="top-right" autoClose={3000} />

            <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedRoute />}>
                    <Route element={<AdminLayout />}>
                        <Route path="/" element={<Dashboard />} />

                        <Route path="/quizzes" element={<Quizzes />} />

                        <Route
                            path="/quizzes/:quizId/questions"
                            element={<ManageQuestions />}
                        />

                        <Route path="/edit-quiz/:id" element={<EditQuiz />} />

                        <Route path="/preview-quiz/:id" element={<PreviewQuiz />} />

                        <Route path="/create-quiz" element={<CreateQuiz />} />

                        <Route path="/questions" element={<Questions />} />

                        <Route
                            path="/create-question"
                            element={<CreateQuestion />}
                        />

                        <Route
                            path="/edit-question/:id"
                            element={<EditQuestion />}
                        />
                        <Route path="/reports" element={<QuizReports />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
