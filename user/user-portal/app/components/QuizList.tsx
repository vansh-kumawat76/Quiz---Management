
"use client";

import { useEffect, useState } from "react";
import { getAllQuizzes, Quiz } from "../../services/quizService";
import { useRouter } from "next/navigation";
import {
    Clock3,
    ArrowUpRight,
    BookOpen,
    Sparkles,
    GraduationCap,
    Play,
} from "lucide-react";

export default function QuizList() {
    const router = useRouter();

    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                const response = await getAllQuizzes();

                if (response.success) {
                    setQuizzes(response.quizzes || []);
                } else {
                    setError("Unable to load quizzes.");
                }
            } catch (error) {
                setError("Failed to connect with server.");
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchQuizzes();
    }, []);

    if (loading) {
        return (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((item) => (
                    <div
                        key={item}
                        className="animate-pulse rounded-2xl border border-white/10 bg-[#111827] p-6"
                    >
                        <div className="h-12 w-12 rounded-xl bg-slate-700" />
                        <div className="mt-6 h-5 w-3/4 rounded bg-slate-700" />
                        <div className="mt-4 h-3 w-full rounded bg-slate-800" />
                        <div className="mt-2 h-3 w-2/3 rounded bg-slate-800" />
                        <div className="mt-8 h-11 rounded-xl bg-slate-700" />
                    </div>
                ))}
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">
                <p className="text-red-400">{error}</p>
            </div>
        );
    }

    if (quizzes.length === 0) {
        return (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
                <BookOpen className="mx-auto h-12 w-12 text-slate-500" />
                <h3 className="mt-5 text-xl font-bold text-white">
                    No Quizzes Available
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                    New quizzes will appear here when they are published.
                </p>
            </div>
        );
    }

    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {quizzes.map((quiz, index) => (
                <div
                    key={quiz._id}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#151D32] to-[#0D1322] p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-950/40"
                >
                    {/* Decorative Glow */}
                    <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-violet-500/20" />

                    {/* Card Header */}
                    <div className="relative flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
                            <GraduationCap size={24} />
                        </div>

                        <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                            Published
                        </span>
                    </div>

                    {/* Quiz Details */}
                    <div className="relative mt-6">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-blue-400">
                            Challenge {String(index + 1).padStart(2, "0")}
                        </p>

                        <h3 className="line-clamp-2 min-h-14 text-xl font-bold leading-7 text-white transition group-hover:text-blue-300">
                            {quiz.title}
                        </h3>

                        <p className="mt-3 line-clamp-3 min-h-[60px] text-sm leading-6 text-slate-400">
                            {quiz.description || "Challenge yourself and test your knowledge with this quiz."}
                        </p>
                    </div>

                    {/* Quiz Information */}
                    <div className="relative mt-6 flex items-center gap-3 border-y border-white/10 py-4">
                        <div className="flex flex-1 items-center gap-2 text-sm text-slate-400">
                            <Clock3 size={17} className="text-blue-400" />
                            <span>{quiz.durationMinutes} min</span>
                        </div>

                        <div className="flex flex-1 items-center gap-2 text-sm text-slate-400">
                            <BookOpen size={17} className="text-violet-400" />
                            <span>Quiz Challenge</span>
                        </div>
                    </div>

                    {/* Start Button */}
                    <button
                        onClick={() => router.push(`/quiz/${quiz._id}`)}
                        className="relative mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:from-blue-500 hover:to-violet-500 hover:shadow-blue-500/30 active:scale-[0.98]"
                    >
                        <Play size={17} fill="currentColor" />
                        Start Quiz
                        <ArrowUpRight
                            size={18}
                            className="ml-auto transition group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </button>
                </div>
            ))}
        </div>
    );
}
