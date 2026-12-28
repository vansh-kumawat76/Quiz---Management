
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import {
    getAllQuizSets,
    updateQuizSet
} from "../../services/quizService";

export default function EditQuiz() {
    const { id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        durationMinutes: 30
    });

    const { data, isLoading, isError } = useQuery({
        queryKey: ["quiz-sets"],
        queryFn: getAllQuizSets
    });

    useEffect(() => {
        const quizzes = data?.quizzes || [];
        const quiz = quizzes.find((item) => item._id === id);

        if (quiz) {
            setFormData({
                title: quiz.title || "",
                description: quiz.description || "",
                durationMinutes: quiz.durationMinutes || 30
            });
        }
    }, [data, id]);

    const mutation = useMutation({
        mutationFn: (updatedData) => updateQuizSet(id, updatedData),

        onSuccess: (response) => {
            toast.success(response.message || "Quiz updated successfully!");
            queryClient.invalidateQueries({ queryKey: ["quiz-sets"] });
            queryClient.invalidateQueries({ queryKey: ["quiz-statistics"] });
            navigate("/quizzes");
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Failed to update quiz."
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

    if (isLoading) return <p className="p-6">Loading quiz...</p>;

    if (isError) return <p className="p-6 text-red-600">Failed to load quiz.</p>;

    const quizExists = (data?.quizzes || []).some(
        (quiz) => quiz._id === id
    );

    if (!quizExists) {
        return <p className="p-6 text-red-600">Quiz not found.</p>;
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Edit Quiz</h1>

            <form
                onSubmit={handleSubmit}
                className="max-w-xl bg-white p-6 rounded-lg shadow space-y-4"
            >
                <div>
                    <label className="block mb-1 font-medium">Quiz Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full border rounded p-2"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1 font-medium">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full border rounded p-2"
                        rows="4"
                    />
                </div>

                <div>
                    <label className="block mb-1 font-medium">
                        Duration (Minutes)
                    </label>
                    <input
                        type="number"
                        name="durationMinutes"
                        value={formData.durationMinutes}
                        onChange={handleChange}
                        min="1"
                        className="w-full border rounded p-2"
                        required
                    />
                </div>

                <div className="flex gap-3">
                    <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="bg-blue-600 text-white px-5 py-2 rounded"
                    >
                        {mutation.isPending ? "Updating..." : "Update Quiz"}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/quizzes")}
                        className="bg-gray-200 px-5 py-2 rounded"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
