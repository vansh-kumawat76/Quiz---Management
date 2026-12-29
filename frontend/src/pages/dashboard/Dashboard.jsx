
import { useQuery } from "@tanstack/react-query";
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from "recharts";

import { getQuizStatistics } from "../../services/quizService";

const COLORS = ["#22c55e", "#f97316"];

export default function Dashboard() {
    const { data, isLoading, isError, refetch } = useQuery({
        queryKey: ["quiz-statistics"],
        queryFn: getQuizStatistics,
    });

    const stats = data?.statistics || {};

    const cards = [
        { title: "Total Quizzes", value: stats.totalQuizzes ?? 0, color: "text-blue-600", icon: "📝" },
        { title: "Published Quizzes", value: stats.publishedQuizzes ?? 0, color: "text-green-600", icon: "🚀" },
        { title: "Draft Quizzes", value: stats.draftQuizzes ?? 0, color: "text-orange-600", icon: "📋" },
        { title: "Total Questions", value: stats.totalQuestions ?? 0, color: "text-purple-600", icon: "❓" },
        { title: "Total Attempts", value: stats.totalAttempts ?? 0, color: "text-pink-600", icon: "👥" },
    ];

    const pieData = [
        { name: "Published", value: stats.publishedQuizzes ?? 0 },
        { name: "Draft", value: stats.draftQuizzes ?? 0 },
    ];

    const barData = [
        { name: "Quizzes", total: stats.totalQuizzes ?? 0 },
        { name: "Questions", total: stats.totalQuestions ?? 0 },
        { name: "Attempts", total: stats.totalAttempts ?? 0 },
    ];

    if (isLoading) {
        return <div className="p-8 text-center">Loading Dashboard...</div>;
    }

    if (isError) {
        return (
            <div className="p-8 text-center">
                <p className="mb-4 text-red-600">Failed to load statistics.</p>
                <button onClick={() => refetch()} className="rounded bg-blue-600 px-4 py-2 text-white">
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
                <p className="mt-2 text-gray-500">Quiz platform analytics and overview.</p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => (
                    <div key={card.title} className="rounded-xl border bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">{card.title}</p>
                                <h2 className={`mt-3 text-3xl font-bold ${card.color}`}>
                                    {card.value}
                                </h2>
                            </div>
                            <span className="text-3xl">{card.icon}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">

                {/* Pie Chart */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <h2 className="mb-6 text-xl font-semibold text-gray-800">
                        Quiz Publication Status
                    </h2>

                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={pieData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                label
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={entry.name} fill={COLORS[index]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Bar Chart */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <h2 className="mb-6 text-xl font-semibold text-gray-800">
                        Platform Overview
                    </h2>

                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={barData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="total" name="Count" fill="#6366f1" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
