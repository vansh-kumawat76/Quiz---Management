import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createQuizSet } from "../../services/quizService";
import { toast } from "react-toastify";

const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

export default function CreateQuiz() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        durationMinutes: 30
    });

    const mutation = useMutation({
        mutationFn: createQuizSet,
        onSuccess: (data) => {
            toast.success(data.message || "Quiz created successfully!");
            queryClient.invalidateQueries({ queryKey: ["quiz-sets"] });
            queryClient.invalidateQueries({ queryKey: ["quiz-statistics"] });
            navigate("/quizzes");
        },
        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Failed to create quiz."
            );
        }
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: name === "durationMinutes" ? Number(value) : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.title.trim()) {
            toast.error("Quiz title is required.");
            return;
        }

        if (formData.durationMinutes <= 0) {
            toast.error("Duration must be greater than zero.");
            return;
        }

        mutation.mutate(formData);
    };

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
            <div className="mx-auto max-w-2xl">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Create New Quiz
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Fill in the details below to create a new quiz set.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                    <div className="grid gap-5 p-5 sm:grid-cols-3 sm:p-6">
                        <div className="sm:col-span-2">
                            <label htmlFor="title" className={labelClass}>
                                Quiz Title <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="title"
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. JavaScript Basics"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="durationMinutes" className={labelClass}>
                                Duration (minutes)
                            </label>
                            <input
                                id="durationMinutes"
                                type="number"
                                name="durationMinutes"
                                min="1"
                                value={formData.durationMinutes}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                        <div className="sm:col-span-3">
                            <label htmlFor="description" className={labelClass}>
                                Description
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="What is this quiz about?"
                                rows="4"
                                className={`${inputClass} resize-none`}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
                        <button
                            type="button"
                            onClick={() => navigate("/quizzes")}
                            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-4 focus:ring-slate-200"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={mutation.isPending}
                            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {mutation.isPending ? "Creating..." : "Create Quiz"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}