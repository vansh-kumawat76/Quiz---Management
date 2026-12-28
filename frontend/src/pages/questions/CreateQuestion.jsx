import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createQuiz } from "../../services/quizService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

function CreateQuestion() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [questions, setQuestions] = useState("");
    const [options, setOptions] = useState(["", "", "", ""]);
    const [correctIndex, setCorrectIndex] = useState("");

    const mutation = useMutation({
        mutationFn: createQuiz,
        onSuccess: () => {
            toast.success("Question created successfully!");
            queryClient.invalidateQueries({ queryKey: ["quizzes"] });
            navigate("/questions");
        },
        onError: () => {
            toast.error("Failed to create question.");
        },
    });

    const handleOptionChange = (index, value) => {
        const updated = [...options];
        updated[index] = value;
        setOptions(updated);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !questions.trim() ||
            options.some((option) => !option.trim()) ||
            correctIndex === ""
        ) {
            toast.error("Please fill all fields.");
            return;
        }

        mutation.mutate({
            questions,
            options,
            correctIndex: Number(correctIndex),
        });
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 p-4">
            <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
                    <h1 className="text-xl font-bold text-white">Create Question</h1>
                    <p className="text-sm text-blue-100">
                        Add a new quiz question with 4 options
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 p-6">
                    {/* Question */}
                    <div>
                        <label htmlFor="question" className={labelClass}>
                            Question
                        </label>
                        <textarea
                            id="question"
                            value={questions}
                            onChange={(e) => setQuestions(e.target.value)}
                            placeholder="Enter your question"
                            rows="2"
                            className={`${inputClass} resize-none`}
                        />
                    </div>

                    {/* Options: 2 per row */}
                    <div>
                        <span className={labelClass}>Options</span>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {options.map((option, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <span
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition ${
                                            correctIndex === String(index)
                                                ? "bg-green-500 text-white"
                                                : "bg-slate-100 text-slate-600"
                                        }`}
                                    >
                                        {String.fromCharCode(65 + index)}
                                    </span>
                                    <input
                                        value={option}
                                        onChange={(e) =>
                                            handleOptionChange(index, e.target.value)
                                        }
                                        placeholder={`Option ${index + 1}`}
                                        aria-label={`Option ${index + 1}`}
                                        className={inputClass}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Correct answer + button */}
                    <div className="grid grid-cols-1 items-end gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="correct" className={labelClass}>
                                Correct Answer
                            </label>
                            <select
                                id="correct"
                                value={correctIndex}
                                onChange={(e) => setCorrectIndex(e.target.value)}
                                className={inputClass}
                            >
                                <option value="">Select correct answer</option>
                                {options.map((option, index) => (
                                    <option key={index} value={index}>
                                        Option {String.fromCharCode(65 + index)}
                                        {option && ` - ${option}`}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={mutation.isPending}
                            className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {mutation.isPending ? "Creating..." : "Create Question"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateQuestion;