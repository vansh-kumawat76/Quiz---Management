
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
    getSingleQuiz,
    updateQuiz,
} from "../../services/quizService";

function EditQuestion() {
    const { id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [questions, setQuestions] = useState("");
    const [options, setOptions] = useState(["", "", "", ""]);
    const [correctIndex, setCorrectIndex] = useState("");

    const { data, isLoading, isError } = useQuery({
        queryKey: ["quiz", id],
        queryFn: () => getSingleQuiz(id),
    });

    useEffect(() => {
        const quiz = data?.existQuiz;

        if (quiz) {
            setQuestions(quiz.questions);
            setOptions(quiz.options);
            setCorrectIndex(String(quiz.correctIndex));
        }
    }, [data]);

    const mutation = useMutation({
        mutationFn: (quizData) => updateQuiz(id, quizData),
        onSuccess: () => {
            toast.success("Question updated successfully!");
            queryClient.invalidateQueries({ queryKey: ["quizzes"] });
            queryClient.invalidateQueries({ queryKey: ["quiz", id] });
            navigate("/questions");
        },
        onError: () => {
            toast.error("Failed to update question.");
        },
    });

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

    if (isLoading) return <p className="p-8">Loading question...</p>;
    if (isError || !data?.existQuiz) {
        return <p className="p-8 text-red-500">Question not found.</p>;
    }

    return (
        <div className="min-h-screen bg-slate-100 p-8">
            <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-sm">
                <h1 className="mb-6 text-2xl font-bold text-slate-800">
                    Edit Question
                </h1>

                <form onSubmit={handleSubmit}>
                    <label className="mb-2 block font-medium">Question</label>

                    <textarea
                        value={questions}
                        onChange={(e) => setQuestions(e.target.value)}
                        className="mb-5 w-full rounded-lg border p-3"
                        rows="3"
                    />

                    <label className="mb-3 block font-medium">Options</label>

                    {options.map((option, index) => (
                        <input
                            key={index}
                            value={option}
                            onChange={(e) => {
                                const updated = [...options];
                                updated[index] = e.target.value;
                                setOptions(updated);
                            }}
                            className="mb-3 w-full rounded-lg border p-3"
                            placeholder={`Option ${index + 1}`}
                        />
                    ))}

                    <label className="mb-2 mt-3 block font-medium">
                        Correct Answer
                    </label>

                    <select
                        value={correctIndex}
                        onChange={(e) => setCorrectIndex(e.target.value)}
                        className="mb-6 w-full rounded-lg border p-3"
                    >
                        <option value="">Select correct answer</option>
                        {options.map((option, index) => (
                            <option key={index} value={index}>
                                Option {index + 1}
                            </option>
                        ))}
                    </select>

                    <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="w-full rounded-lg bg-blue-600 p-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        {mutation.isPending ? "Updating..." : "Update Question"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default EditQuestion;
