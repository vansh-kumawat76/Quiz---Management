import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Questions from "./pages/questions/Questions";
import CreateQuestion from "./pages/questions/CreateQuestion";
import EditQuestion from "./pages/questions/EditQuestion";
import Login from "./pages/Login";

import { useQuery } from "@tanstack/react-query";
import { getQuizStatistics } from "./services/quizService";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/layout/AdminLayout";
import Quizzes from "./pages/quizzes/Quizzes";
import CreateQuiz from "./pages/quizzes/CreateQuiz";
import ManageQuestions from "./pages/quizzes/ManageQuestions";
import EditQuiz from "./pages/quizzes/EditQuiz";
import PreviewQuiz from "./pages/quizzes/PreviewQuiz";
function Dashboard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["quiz-statistics"],
    queryFn: getQuizStatistics,
  });

  const statistics = data?.statistics;

  const cards = [
    {
      title: "Total Questions",
      value: statistics?.totalQuestions ?? 0,
      color: "text-blue-600",
    },
    {
      title: "Total Quizzes",
      value: statistics?.totalQuizzes ?? 0,
      color: "text-purple-600",
    },
    {
      title: "Published Quizzes",
      value: statistics?.publishedQuizzes ?? 0,
      color: "text-green-600",
    },
    {
      title: "Draft Quizzes",
      value: statistics?.draftQuizzes ?? 0,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">
      <main className="flex-1 p-8">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                Admin Dashboard
              </h1>

              <p className="mt-2 text-slate-500">
                Manage your quizzes and questions.
              </p>
            </div>

            <button
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.href = "/login";
              }}
              className="rounded-lg bg-red-600 px-5 py-3 font-medium text-white hover:bg-red-700"
            >
              Logout
            </button>
          </div>

          {isError && (
            <div className="mt-6 rounded-lg bg-red-100 p-4 text-red-700">
              Failed to load quiz statistics. Please try again.
            </div>
          )}

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <div
                key={card.title}
                className="rounded-xl bg-white p-6 shadow-sm"
              >
                <p className="text-slate-500">{card.title}</p>

                <h2 className={`mt-3 text-3xl font-bold ${card.color}`}>
                  {isLoading ? "..." : isError ? "--" : card.value}
                </h2>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/create-question"
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
            >
              + Create Question
            </Link>

            <Link
              to="/questions"
              className="rounded-lg bg-slate-800 px-5 py-3 font-medium text-white hover:bg-slate-900"
            >
              Manage Questions
            </Link>

            <Link
              to="/quizzes"
              className="rounded-lg bg-purple-600 px-5 py-3 font-medium text-white hover:bg-purple-700"
            >
              Manage Quizzes
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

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
            <Route path="/create-question" element={<CreateQuestion />} />
            <Route path="/edit-question/:id" element={<EditQuestion />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
