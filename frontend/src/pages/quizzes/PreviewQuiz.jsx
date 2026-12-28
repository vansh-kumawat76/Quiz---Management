import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";

import { getAllQuizSets, getAllQuizzes } from "../../services/quizService";

export default function PreviewQuiz() {
  const { id } = useParams();

  const {
    data: quizData,
    isLoading: quizLoading,
    isError: quizError,
  } = useQuery({
    queryKey: ["quiz-sets"],
    queryFn: getAllQuizSets,
  });

  const {
    data: questionData,
    isLoading: questionsLoading,
    isError: questionsError,
  } = useQuery({
    queryKey: ["quiz-questions", id],
    queryFn: getAllQuizzes,
  });

  const quiz = (quizData?.quizzes || []).find(
    (item) => String(item._id) === String(id),
  );

  const questions = (questionData?.questions || []).filter(
    (question) =>
      String(question.quizId?._id || question.quizId) === String(id),
  );

  if (quizLoading || questionsLoading) {
    return <div className="p-6">Loading quiz preview...</div>;
  }

  if (quizError || questionsError) {
    return <div className="p-6 text-red-600">Failed to load quiz preview.</div>;
  }

  if (!quiz) {
    return <div className="p-6 text-red-600">Quiz not found.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-gray-800">Quiz Preview</h1>

          <div className="flex gap-2">
            <Link
              to={`/edit-quiz/${id}`}
              className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Edit Quiz
            </Link>

            <Link
              to={`/quizzes/${id}/questions`}
              className="rounded bg-purple-600 px-4 py-2 text-white hover:bg-purple-700"
            >
              Manage Questions
            </Link>

            <Link
              to="/quizzes"
              className="rounded bg-gray-600 px-4 py-2 text-white hover:bg-gray-700"
            >
              Back
            </Link>
          </div>
        </div>

        <div className="mb-6 rounded-lg bg-white p-6 shadow">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">
            {quiz.title}
          </h2>

          <p className="mb-4 text-gray-600">
            {quiz.description || "No description available."}
          </p>

          <div className="flex flex-wrap gap-4 text-sm">
            <span className="rounded bg-blue-100 px-3 py-2 text-blue-700">
              Duration: {quiz.durationMinutes} minutes
            </span>

            <span
              className={`rounded px-3 py-2 ${
                quiz.isPublished
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {quiz.isPublished ? "Published" : "Draft"}
            </span>

            <span className="rounded bg-gray-100 px-3 py-2 text-gray-700">
              Total Questions: {questions.length}
            </span>
          </div>
        </div>

        <div className="space-y-5">
          <h2 className="text-xl font-bold text-gray-800">Questions</h2>

          {questions.length === 0 ? (
            <div className="rounded-lg bg-white p-6 text-center text-gray-500 shadow">
              No questions added to this quiz yet.
            </div>
          ) : (
            questions.map((question, index) => (
              <div
                key={question._id}
                className="rounded-lg bg-white p-6 shadow"
              >
                <h3 className="mb-4 font-semibold text-gray-800">
                  Q{index + 1}. {question.questions}
                </h3>

                <div className="space-y-3">
                  {question.options.map((option, optionIndex) => {
                    const isCorrect = optionIndex === question.correctIndex;

                    return (
                      <div
                        key={optionIndex}
                        className={`rounded-lg border p-3 ${
                          isCorrect
                            ? "border-green-500 bg-green-50 text-green-800"
                            : "border-gray-200 bg-gray-50 text-gray-700"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span>
                            {String.fromCharCode(65 + optionIndex)}. {option}
                          </span>

                          {isCorrect && (
                            <span className="text-sm font-semibold">
                              Correct Answer
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
