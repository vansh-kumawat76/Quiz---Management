import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import {
  getAllQuizzes,
  createQuiz,
  updateQuiz,
  deleteQuiz,
} from "../../services/quizService";

export default function ManageQuestions() {
  const { quizId } = useParams();
  const queryClient = useQueryClient();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    questions: "",
    options: ["", "", "", ""],
    correctIndex: 0,
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["quiz-questions", quizId],
    queryFn: getAllQuizzes,
  });

  const refreshQuestions = () => {
    queryClient.invalidateQueries({
      queryKey: ["quiz-questions", quizId],
    });
  };

  const resetForm = () => {
    setFormData({
      questions: "",
      options: ["", "", "", ""],
      correctIndex: 0,
    });

    setEditingId(null);
    setShowForm(false);
  };

  // ADD QUESTION
  const addQuestionMutation = useMutation({
    mutationFn: createQuiz,

    onSuccess: (data) => {
      toast.success(data.message || "Question added successfully!");
      refreshQuestions();
      resetForm();
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to add question.");
    },
  });

  // UPDATE QUESTION
  const updateQuestionMutation = useMutation({
    mutationFn: ({ id, quizData }) => updateQuiz(id, quizData),

    onSuccess: (data) => {
      toast.success(data.message || "Question updated successfully!");
      refreshQuestions();
      resetForm();
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to update question.",
      );
    },
  });

  // DELETE QUESTION
  const deleteQuestionMutation = useMutation({
    mutationFn: deleteQuiz,

    onSuccess: (data) => {
      toast.success(data.message || "Question deleted successfully!");
      refreshQuestions();
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to delete question.",
      );
    },
  });

  const handleDelete = (questionId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this question?",
    );

    if (confirmDelete) {
      deleteQuestionMutation.mutate(questionId);
    }
  };

  const handleOptionChange = (index, value) => {
    const updatedOptions = [...formData.options];
    updatedOptions[index] = value;

    setFormData((prev) => ({
      ...prev,
      options: updatedOptions,
    }));
  };

  const handleEdit = (question) => {
    setFormData({
      questions: question.questions,
      options: [...question.options],
      correctIndex: question.correctIndex,
    });

    setEditingId(question._id);
    setShowForm(true);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.questions.trim()) {
      toast.error("Please enter a question.");
      return;
    }

    if (formData.options.some((option) => !option.trim())) {
      toast.error("Please fill all four options.");
      return;
    }

    const quizData = {
      questions: formData.questions.trim(),
      options: formData.options.map((option) => option.trim()),
      correctIndex: Number(formData.correctIndex),
    };

    if (editingId) {
      updateQuestionMutation.mutate({
        id: editingId,
        quizData,
      });
    } else {
      addQuestionMutation.mutate({
        quizId,
        ...quizData,
      });
    }
  };

  if (isLoading) {
    return <div className="p-8">Loading questions...</div>;
  }

  if (isError) {
    return <div className="p-8 text-red-600">Failed to load questions.</div>;
  }

  const allQuestions = data?.questions || [];

  const questions = allQuestions.filter(
    (question) => String(question.quizId) === String(quizId),
  );

  const isSaving =
    addQuestionMutation.isPending || updateQuestionMutation.isPending;

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Manage Questions
          </h1>

          <p className="mt-2 text-slate-500">
            Add and manage questions for this quiz.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => {
              if (showForm) {
                resetForm();
              } else {
                setShowForm(true);
              }
            }}
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            {showForm ? "Cancel" : "+ Add Question"}
          </button>

          <Link to="/quizzes" className="rounded-lg border px-5 py-3">
            Back to Quizzes
          </Link>
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 space-y-4 rounded-lg bg-white p-6 shadow"
        >
          <h2 className="text-xl font-semibold">
            {editingId ? "Edit Question" : "Add New Question"}
          </h2>

          <div>
            <label className="mb-2 block font-medium">Question</label>

            <textarea
              value={formData.questions}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  questions: e.target.value,
                }))
              }
              placeholder="Enter your question"
              className="w-full rounded-lg border p-3"
              rows="3"
            />
          </div>

          {formData.options.map((option, index) => (
            <div key={index}>
              <label className="mb-2 block font-medium">
                Option {String.fromCharCode(65 + index)}
              </label>

              <input
                type="text"
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
                placeholder={`Enter option ${index + 1}`}
                className="w-full rounded-lg border p-3"
              />
            </div>
          ))}

          <div>
            <label className="mb-2 block font-medium">Correct Answer</label>

            <select
              value={formData.correctIndex}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  correctIndex: Number(e.target.value),
                }))
              }
              className="w-full rounded-lg border p-3"
            >
              {formData.options.map((option, index) => (
                <option key={index} value={index}>
                  Option {String.fromCharCode(65 + index)}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700 disabled:opacity-50"
          >
            {isSaving
              ? "Saving..."
              : editingId
                ? "Update Question"
                : "Save Question"}
          </button>
        </form>
      )}

      <div className="mb-5 rounded-lg bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-800">
          Total Questions: {questions.length}
        </h2>
      </div>

      <div className="space-y-4">
        {questions.length === 0 ? (
          <div className="rounded-lg bg-white p-8 text-center text-slate-500">
            No questions added to this quiz yet.
          </div>
        ) : (
          questions.map((question, index) => (
            <div
              key={question._id}
              className="rounded-lg bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-semibold text-slate-800">
                  Q{index + 1}. {question.questions}
                </h3>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(question)}
                    className="rounded-lg bg-blue-100 px-4 py-2 text-sm text-blue-700 hover:bg-blue-200"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(question._id)}
                    disabled={deleteQuestionMutation.isPending}
                    className="rounded-lg bg-red-100 px-4 py-2 text-sm text-red-700 hover:bg-red-200 disabled:opacity-50"
                  >
                    {deleteQuestionMutation.isPending
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {question.options?.map((option, optionIndex) => (
                  <p
                    key={optionIndex}
                    className={`rounded p-3 ${
                      optionIndex === question.correctIndex
                        ? "bg-green-100 text-green-800"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {String.fromCharCode(65 + optionIndex)}. {option}
                    {optionIndex === question.correctIndex && " ✓"}
                  </p>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
