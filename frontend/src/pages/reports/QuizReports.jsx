
import { useQuery } from "@tanstack/react-query";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import { getQuizPerformanceReports } from "../../services/quizService";

function QuizReports() {
    const {
        data,
        isLoading,
        isError
    } = useQuery({
        queryKey: ["quiz-performance-reports"],
        queryFn: getQuizPerformanceReports
    });

    const reports = data?.reports || [];

    const totalAttempts = reports.reduce(
        (sum, report) => sum + report.totalAttempts,
        0
    );

    const averageScore = reports.length
        ? (
            reports.reduce(
                (sum, report) => sum + report.averageScore,
                0
            ) / reports.length
        ).toFixed(2)
        : 0;

    if (isLoading) {
        return (
            <div className="p-6 text-center text-gray-500">
                Loading performance reports...
            </div>
        );
    }

    if (isError) {
        return (
            <div className="p-6 text-center text-red-500">
                Failed to load performance reports.
            </div>
        );
    }

    return (
        <div className="space-y-6 p-6">

            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Quiz Performance Reports
                </h1>
                <p className="mt-1 text-gray-500">
                    Analyze quiz attempts and student performance.
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

                <div className="rounded-xl bg-white p-5 shadow">
                    <p className="text-sm text-gray-500">
                        Total Quiz Sets
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-blue-600">
                        {reports.length}
                    </h2>
                </div>

                <div className="rounded-xl bg-white p-5 shadow">
                    <p className="text-sm text-gray-500">
                        Total Attempts
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-purple-600">
                        {totalAttempts}
                    </h2>
                </div>

                <div className="rounded-xl bg-white p-5 shadow">
                    <p className="text-sm text-gray-500">
                        Average Score
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-green-600">
                        {averageScore}%
                    </h2>
                </div>

            </div>

            {/* Performance Chart */}
            <div className="rounded-xl bg-white p-6 shadow">
                <h2 className="mb-5 text-lg font-semibold text-gray-800">
                    Quiz Performance Overview
                </h2>

                {reports.length === 0 ? (
                    <p className="py-10 text-center text-gray-500">
                        No performance data available yet.
                    </p>
                ) : (
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={reports}>
                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis
                                    dataKey="quizTitle"
                                    tick={{ fontSize: 11 }}
                                />

                                <YAxis />

                                <Tooltip />

                                <Bar
                                    dataKey="averageScore"
                                    name="Average Score (%)"
                                    fill="#3b82f6"
                                />

                                <Bar
                                    dataKey="highestScore"
                                    name="Highest Score (%)"
                                    fill="#22c55e"
                                />

                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>

            {/* Reports Table */}
            <div className="overflow-hidden rounded-xl bg-white shadow">

                <div className="border-b p-5">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Detailed Performance
                    </h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">

                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="p-4">Quiz Title</th>
                                <th className="p-4">Attempts</th>
                                <th className="p-4">Average</th>
                                <th className="p-4">Highest</th>
                                <th className="p-4">Lowest</th>
                                <th className="p-4">Questions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {reports.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="p-6 text-center text-gray-500"
                                    >
                                        No reports found.
                                    </td>
                                </tr>
                            ) : (
                                reports.map((report) => (
                                    <tr
                                        key={report.quizId}
                                        className="border-t hover:bg-gray-50"
                                    >
                                        <td className="p-4 font-medium text-gray-800">
                                            {report.quizTitle}
                                        </td>

                                        <td className="p-4">
                                            {report.totalAttempts}
                                        </td>

                                        <td className="p-4 font-semibold text-blue-600">
                                            {report.averageScore}%
                                        </td>

                                        <td className="p-4 text-green-600">
                                            {report.highestScore}%
                                        </td>

                                        <td className="p-4 text-red-600">
                                            {report.lowestScore}%
                                        </td>

                                        <td className="p-4">
                                            {report.totalQuestions}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>

                    </table>
                </div>
            </div>

        </div>
    );
}

export default QuizReports;
