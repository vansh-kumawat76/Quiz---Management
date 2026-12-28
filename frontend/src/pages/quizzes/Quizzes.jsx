
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import {
  getAllQuizSets,
  deleteQuizSet,
  publishQuizSet,
  unpublishQuizSet,
} from "../../services/quizService";

export default function Quizzes() {
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["quiz-sets"],
    queryFn: getAllQuizSets,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteQuizSet,
    onSuccess: () => {
      toast.success("Quiz deleted successfully.");
      queryClient.invalidateQueries({ queryKey: ["quiz-sets"] });
      queryClient.invalidateQueries({ queryKey: ["quiz-statistics"] });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to delete quiz.");
    },
  });

  const publishMutation = useMutation({
    mutationFn: publishQuizSet,
    onSuccess: () => {
      toast.success("Quiz published successfully.");
      queryClient.invalidateQueries({ queryKey: ["quiz-sets"] });
      queryClient.invalidateQueries({ queryKey: ["quiz-statistics"] });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to publish quiz.");
    },
  });

  const unpublishMutation = useMutation({
    mutationFn: unpublishQuizSet,
    onSuccess: () => {
      toast.success("Quiz unpublished successfully.");
      queryClient.invalidateQueries({ queryKey: ["quiz-sets"] });
      queryClient.invalidateQueries({ queryKey: ["quiz-statistics"] });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to unpublish quiz.");
    },
  });

  const quizzes = data?.quizzes || [];

  const handleDelete = (id, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}" and all its questions?`,
    );

    if (confirmed) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) {
    return <div className="p-8 text-slate-600">Loading quizzes...</div>;
  }

  if (isError) {
    return (
      <div className="rounded-lg bg-red-100 p-5 text-red-700">
        Failed to load quizzes. Please try again.
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Manage Quizzes</h1>
          <p className="mt-2 text-slate-500">
            Create and manage your quiz sets.
          </p>
        </div>

        <Link
          to="/create-quiz"
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
        >
          + Create Quiz
        </Link>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="p-4">Quiz Title</th>
              <th className="p-4">Duration</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {quizzes.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-8 text-center text-slate-500">
                  No quizzes found.
                </td>
              </tr>
            ) : (
              quizzes.map((quiz) => (
                <tr key={quiz._id} className="border-t border-slate-200">
                  <td className="p-4">
                    <p className="font-semibold text-slate-800">{quiz.title}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {quiz.description}
                    </p>
                  </td>

                  <td className="p-4 text-slate-600">
                    {quiz.durationMinutes} minutes
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium ${
                        quiz.isPublished
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {quiz.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        to={`/preview-quiz/${quiz._id}`}
                        className="rounded bg-indigo-100 px-3 py-2 text-sm text-indigo-700 hover:bg-indigo-200"
                      >
                        Preview
                      </Link>

                      <Link
                        to={`/quizzes/${quiz._id}/questions`}
                        className="rounded bg-purple-100 px-3 py-2 text-sm text-purple-700 hover:bg-purple-200"
                      >
                        Manage Questions
                      </Link>

                      <Link
                        to={`/edit-quiz/${quiz._id}`}
                        className="rounded bg-blue-100 px-3 py-2 text-sm text-blue-700 hover:bg-blue-200"
                      >
                        Edit
                      </Link>

                      {quiz.isPublished ? (
                        <button
                          disabled={unpublishMutation.isPending}
                          onClick={() => unpublishMutation.mutate(quiz._id)}
                          className="rounded bg-orange-100 px-3 py-2 text-sm text-orange-700 disabled:opacity-50"
                        >
                          Unpublish
                        </button>
                      ) : (
                        <button
                          disabled={publishMutation.isPending}
                          onClick={() => publishMutation.mutate(quiz._id)}
                          className="rounded bg-green-100 px-3 py-2 text-sm text-green-700 disabled:opacity-50"
                        >
                          Publish
                        </button>
                      )}

                      <button
                        disabled={deleteMutation.isPending}
                        onClick={() => handleDelete(quiz._id, quiz.title)}
                        className="rounded bg-red-100 px-3 py-2 text-sm text-red-700 disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
