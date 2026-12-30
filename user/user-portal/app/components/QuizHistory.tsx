
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    getQuizResultHistory,
    type QuizHistory,
} from "../../services/quizService";

export default function QuizHistory() {
    const [history, setHistory] = useState<QuizHistory[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await getQuizResultHistory();

                if (response.success) {
                    setHistory(response.results || []);
                } else {
                    setError("Unable to fetch quiz history.");
                }
            } catch (error) {
                console.error(error);
                setError("Failed to connect with server.");
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    const formatDate = (date: string) => {
        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date unavailable";
        }

        return parsedDate.toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#070b18] px-5 text-white">
                <div className="text-center">
                    <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-500" />
                    <p className="text-lg font-medium text-slate-300">
                        Loading your quiz history...
                    </p>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#070b18] px-5 text-white">
                <div className="max-w-md rounded-2xl border border-red-500/20 bg-slate-900/80 p-8 text-center">
                    <div className="mb-4 text-4xl">⚠️</div>
                    <h2 className="text-xl font-bold">Something went wrong</h2>
                    <p className="mt-3 text-red-400">{error}</p>
                    <Link
                        href="/"
                        className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500"
                    >
                        Back to Home
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#070b18] px-5 py-12 text-white sm:px-8">
            {/* Background effects */}
            <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
            <div className="pointer-events-none absolute -right-40 top-80 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />

            <div className="relative mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
                            <span>✦</span>
                            Your Learning Journey
                        </div>

                        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                            Quiz <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">History</span>
                        </h1>

                        <p className="mt-3 text-sm text-slate-400 sm:text-base">
                            Track your previous attempts and monitor your progress.
                        </p>
                    </div>

                    <Link
                        href="/"
                        className="rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-blue-500 hover:bg-slate-800"
                    >
                        ← Back to Home
                    </Link>
                </div>

                {/* Summary */}
                <div className="mb-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6 backdrop-blur-xl">
                        <p className="text-sm text-slate-400">Total Attempts</p>
                        <p className="mt-2 text-3xl font-extrabold text-white">
                            {history.length}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            Your recorded quiz attempts
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6 backdrop-blur-xl">
                        <p className="text-sm text-slate-400">Average Score</p>
                        <p className="mt-2 text-3xl font-extrabold text-blue-400">
                            {history.length
                                ? (
                                    history.reduce(
                                        (sum, item) => sum + Number(item.score || 0),
                                        0
                                    ) / history.length
                                ).toFixed(1)
                                : "0.0"}%
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                            Across recorded attempts
                        </p>
                    </div>
                </div>

                {/* History list */}
                {history.length === 0 ? (
                    <div className="rounded-3xl border border-slate-700/70 bg-slate-900/60 px-6 py-16 text-center backdrop-blur-xl">
                        <div className="mb-5 text-5xl">📚</div>
                        <h2 className="text-2xl font-bold">
                            No quiz attempts yet
                        </h2>
                        <p className="mx-auto mt-3 max-w-md text-slate-400">
                            Your completed quizzes will appear here. Start your first quiz and track your performance!
                        </p>
                        <Link
                            href="/"
                            className="mt-7 inline-block rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3 font-bold transition hover:scale-105"
                        >
                            Explore Quizzes →
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {history.map((item, index) => {
                            const score = Math.min(
                                100,
                                Math.max(0, Number(item.score) || 0)
                            );

                            return (
                                <div
                                    key={item._id}
                                    className="group rounded-3xl border border-slate-700/70 bg-slate-900/70 p-6 shadow-xl shadow-black/10 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 sm:p-8"
                                >
                                    {/* Quiz heading */}
                                    <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
                                        <div>
                                            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
                                                Attempt #{history.length - index}
                                            </p>

                                            <h2 className="text-xl font-bold text-white sm:text-2xl">
                                                {item.quizId?.title || "Quiz"}
                                            </h2>

                                            <p className="mt-2 text-sm text-slate-400">
                                                📅 {formatDate(item.createdAt)}
                                            </p>
                                        </div>

                                        <div className="rounded-2xl border border-blue-400/20 bg-blue-500/10 px-5 py-3 text-center">
                                            <p className="text-2xl font-extrabold text-blue-400">
                                                {score}%
                                            </p>
                                            <p className="text-xs text-slate-400">
                                                Final Score
                                            </p>
                                        </div>
                                    </div>

                                    {/* Score progress */}
                                    <div className="mb-7">
                                        <div className="mb-2 flex justify-between text-sm">
                                            <span className="text-slate-400">
                                                Performance
                                            </span>
                                            <span className="font-semibold text-white">
                                                {score}%
                                            </span>
                                        </div>

                                        <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-700"
                                                style={{ width: `${score}%` }}
                                            />
                                        </div>
                                    </div>

                                    {/* Statistics */}
                                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                        <StatCard
                                            label="Total"
                                            value={item.totalQuestions}
                                            color="text-white"
                                            icon="📋"
                                        />

                                        <StatCard
                                            label="Correct"
                                            value={item.correctAnswers}
                                            color="text-emerald-400"
                                            icon="✓"
                                        />

                                        <StatCard
                                            label="Wrong"
                                            value={item.wrongAnswers}
                                            color="text-rose-400"
                                            icon="✕"
                                        />

                                        <StatCard
                                            label="Unanswered"
                                            value={item.unanswered}
                                            color="text-amber-400"
                                            icon="○"
                                        />
                                    </div>

                                    {/* Footer */}
                                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
                                        <p className="text-sm text-slate-400">
                                            Attempted:{" "}
                                            <span className="font-semibold text-white">
                                                {item.attemptedQuestions}
                                            </span>
                                            {" / "}
                                            {item.totalQuestions}
                                        </p>

                                        <span className="rounded-lg bg-slate-800 px-3 py-2 text-xs font-medium text-slate-300">
                                            Completed Attempt
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </main>
    );
}

interface StatCardProps {
    label: string;
    value: number;
    color: string;
    icon: string;
}

function StatCard({ label, value, color, icon }: StatCardProps) {
    return (
        <div className="rounded-2xl border border-slate-700/60 bg-slate-800/60 p-4 transition hover:bg-slate-800">
            <div className="mb-3 flex items-center justify-between">
                <span className="text-xs text-slate-400">{label}</span>
                <span className="text-lg">{icon}</span>
            </div>
            <p className={`text-2xl font-extrabold ${color}`}>
                {value ?? 0}
            </p>
        </div>
    );
}
