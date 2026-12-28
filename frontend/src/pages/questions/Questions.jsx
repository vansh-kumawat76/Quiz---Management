import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getAllQuizzes, deleteQuiz } from "../../services/quizService";
import { useNavigate } from "react-router-dom";

function Questions() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const { data, isLoading, isError } = useQuery({
        queryKey: ["quizzes"],
        queryFn: getAllQuizzes,
    });

    const deleteMutation = useMutation({
        mutationFn: deleteQuiz,
        onSuccess: () => {
            toast.success("Question deleted successfully!");
            queryClient.invalidateQueries({ queryKey: ["quizzes"] });
        },
        onError: () => {
            toast.error("Failed to delete question.");
        },
    });

    const questions = data?.questions || [];

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this question?"
        );

        if (confirmDelete) {
            deleteMutation.mutate(id);
        }
    };

    if (isLoading) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-100">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
                <p className="text-sm font-medium text-slate-600">
                    Loading questions...
                </p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
                <p className="rounded-xl border border-red-200 bg-red-50 px-6 py-4 font-medium text-red-600">
                    Failed to load questions.
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 p-4 sm:p-8">
            <div className="mx-auto max-w-5xl">
                {/* Header */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5 shadow-lg">
                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            Manage Questions
                        </h1>
                        <p className="text-sm text-blue-100">
                            Edit or delete your quiz questions
                        </p>
                    </div>
                    <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white">
                        Total: {questions.length}
                    </span>
                </div>

                {questions.length === 0 ? (
                    <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-12 text-center">
                        <p className="text-lg font-semibold text-slate-700">
                            No questions available yet.
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                            Create a question and it will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {questions.map((item, index) => {
                            const isDeleting =
                                deleteMutation.isPending &&
                                deleteMutation.variables === item._id;

                            return (
                                <div
                                    key={item._id}
                                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                                >
                                    {/* Question + buttons */}
                                    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                        <div className="flex items-start gap-3">
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-700">
                                                {index + 1}
                                            </span>
                                            <h2 className="whitespace-pre-wrap pt-1 font-semibold text-slate-800">
                                                {item.questions}
                                            </h2>
                                        </div>

                                        <div className="flex shrink-0 gap-2 self-end sm:self-start">
                                            <button
                                                onClick={() =>
                                                    navigate(`/edit-question/${item._id}`)
                                                }
                                                className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white active:scale-95"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item._id)}
                                                disabled={deleteMutation.isPending}
                                                className="rounded-lg border border-red-200 bg-red-50 px-4 py-1.5 text-sm font-semibold text-red-600 transition hover:bg-red-600 hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {isDeleting ? "Deleting..." : "Delete"}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Options: 2 per row */}
                                    <div className="grid gap-2 sm:grid-cols-2">
                                        {item.options.map((option, optionIndex) => {
                                            const isCorrect =
                                                optionIndex === item.correctIndex;

                                            return (
                                                <div
                                                    key={optionIndex}
                                                    className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm ${
                                                        isCorrect
                                                            ? "border-green-500 bg-green-50 text-green-800"
                                                            : "border-slate-200 text-slate-700"
                                                    }`}
                                                >
                                                    <span
                                                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                                                            isCorrect
                                                                ? "bg-green-500 text-white"
                                                                : "bg-slate-100 text-slate-600"
                                                        }`}
                                                    >
                                                        {String.fromCharCode(65 + optionIndex)}
                                                    </span>
                                                    <span className="min-w-0 flex-1 break-words">
                                                        {option}
                                                    </span>
                                                    {isCorrect && (
                                                        <span className="shrink-0 text-xs font-semibold text-green-600">
                                                            ✓ Correct
                                                        </span>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Questions;