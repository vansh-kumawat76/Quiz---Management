
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CountdownCircleTimer } from "react-countdown-circle-timer";

import {
  getQuizQuestions,
  submitQuiz,
  type QuizResult,
  type QuestionReview,
} from "../../../services/quizService";

interface Question {
  _id: string;
  questions: string;
  options: string[];
}

interface QuizPageProps {
  params: Promise<{
    quizId: string;
  }>;
}

export default function QuizPage({ params }: QuizPageProps) {
  const [quizId, setQuizId] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [quizDuration, setQuizDuration] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isTimeUp, setIsTimeUp] = useState(false);

  const [result, setResult] = useState<QuizResult | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submissionStarted = useRef(false);

  // Resolve route params
  useEffect(() => {
    let active = true;

    params.then((resolvedParams) => {
      if (active) {
        setQuizId(resolvedParams.quizId);
      }
    });

    return () => {
      active = false;
    };
  }, [params]);

  // Fetch quiz questions
  useEffect(() => {
    if (!quizId) return;

    const fetchQuestions = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getQuizQuestions(quizId);

        if (response.success) {
          setQuestions(response.questions || []);

          const duration = response.quiz.durationMinutes * 60;

          setQuizDuration(duration);
          setTimeLeft(duration);
        } else {
          setError("Unable to load quiz questions.");
        }
      } catch (err) {
        console.error("Quiz loading failed:", err);
        setError("Failed to connect with server.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [quizId]);

  // Submit quiz
  const handleSubmitQuiz = useCallback(async () => {
    if (submissionStarted.current || result || !quizId) return;

    submissionStarted.current = true;
    setSubmitting(true);
    setIsTimeUp(true);
    setError("");

    try {
      const formattedAnswers = Object.entries(answers).map(
        ([questionId, selectedIndex]) => ({
          questionId,
          selectedIndex,
        })
      );

      const response = await submitQuiz(quizId, formattedAnswers);

      if (response.success) {
        setResult(response.result);
      } else {
        submissionStarted.current = false;
        setIsTimeUp(false);
        setError("Unable to submit quiz. Please try again.");
      }
    } catch (err) {
      console.error("Quiz submission failed:", err);

      submissionStarted.current = false;
      setIsTimeUp(false);
      setError("Unable to submit quiz. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }, [quizId, answers, result]);

  // Loading screen
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080d1a] text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-500" />
          <p className="text-slate-400">Preparing your quiz...</p>
        </div>
      </main>
    );
  }

  // Error screen
  if (error) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[#080d1a] px-5 text-center">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6">
          <p className="text-lg font-semibold text-red-400">{error}</p>
        </div>

        <button
          type="button"
          onClick={() => setError("")}
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
        >
          Continue
        </button>
      </main>
    );
  }

  // Result screen
  if (result) {
    return (
      <main className="min-h-screen bg-[#080d1a] px-4 py-10 text-white sm:px-6">
        <div className="mx-auto max-w-4xl">

          {/* Result heading */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-yellow-400/20 bg-yellow-400/10 text-4xl">
              🏆
            </div>

            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              Quiz Completed
            </p>

            <h1 className="text-3xl font-bold sm:text-4xl">
              Your Performance
            </h1>

            <p className="mt-3 text-slate-400">
              Great effort! Here is your quiz summary.
            </p>
          </div>

          {/* Score card */}
          <div className="mb-8 rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/20 via-slate-900 to-purple-600/20 p-8 text-center shadow-2xl shadow-blue-950/20">
            <p className="mb-3 text-sm font-medium text-slate-400">
              Your Final Score
            </p>

            <h2 className="text-6xl font-extrabold text-blue-400 sm:text-7xl">
              {result.score}%
            </h2>

            <div className="mx-auto mt-6 h-3 max-w-md overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-1000"
                style={{
                  width: `${Math.max(0, Math.min(100, result.score))}%`,
                }}
              />
            </div>
          </div>

          {/* Statistics */}
          <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              {
                label: "Total Questions",
                value: result.totalQuestions,
                color: "text-white",
              },
              {
                label: "Attempted",
                value: result.attemptedQuestions,
                color: "text-blue-400",
              },
              {
                label: "Correct",
                value: result.correctAnswers,
                color: "text-green-400",
              },
              {
                label: "Wrong",
                value: result.wrongAnswers,
                color: "text-red-400",
              },
              {
                label: "Unanswered",
                value: result.unanswered,
                color: "text-yellow-400",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5"
              >
                <p className="text-sm text-slate-400">{stat.label}</p>
                <h3 className={`mt-2 text-3xl font-bold ${stat.color}`}>
                  {stat.value}
                </h3>
              </div>
            ))}
          </div>

          {/* Question review */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Question Review</h2>
            <p className="mt-2 text-sm text-slate-400">
              Review your answers and learn from your mistakes.
            </p>
          </div>

          <div className="space-y-5">
            {result.review.map((item: QuestionReview, index: number) => (
              <div
                key={item.questionId}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-7"
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-semibold text-slate-300">
                    Question {index + 1}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      !item.isAttempted
                        ? "bg-yellow-500/10 text-yellow-400"
                        : item.isCorrect
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {!item.isAttempted
                      ? "Not Attempted"
                      : item.isCorrect
                      ? "Correct"
                      : "Wrong"}
                  </span>
                </div>

                <h3 className="mb-5 text-lg font-semibold leading-relaxed text-white">
                  {item.question}
                </h3>

                <div className="space-y-3">
                  {item.options.map((option, optionIndex) => {
                    const isCorrect = optionIndex === item.correctIndex;
                    const isSelected = optionIndex === item.selectedIndex;

                    return (
                      <div
                        key={optionIndex}
                        className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${
                          isCorrect
                            ? "border-green-500/40 bg-green-500/10"
                            : isSelected
                            ? "border-red-500/40 bg-red-500/10"
                            : "border-slate-700 bg-slate-800/50"
                        }`}
                      >
                        <span className="text-sm text-slate-200">
                          {String.fromCharCode(65 + optionIndex)}. {option}
                        </span>

                        <span className="text-xs font-semibold">
                          {isCorrect ? (
                            <span className="text-green-400">
                              Correct Answer
                            </span>
                          ) : isSelected ? (
                            <span className="text-red-400">Your Answer</span>
                          ) : null}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const answeredCount = Object.keys(answers).length;
  const progress =
    questions.length > 0
      ? ((currentQuestionIndex + 1) / questions.length) * 100
      : 0;

  const formattedTime = `${String(Math.floor(timeLeft / 60)).padStart(2, "0")}:${String(timeLeft % 60).padStart(2, "0")}`;

  // Quiz screen
  return (
    <main className="min-h-screen bg-[#080d1a] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              QuizMaster
            </p>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              Test Your Knowledge
            </h1>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3">
            <span className="text-xl">📚</span>
            <div>
              <p className="text-xs text-slate-400">Questions</p>
              <p className="font-bold">
                {currentQuestionIndex + 1} / {questions.length}
              </p>
            </div>
          </div>
        </header>

        {questions.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">
            <p className="text-lg text-slate-400">
              No questions available in this quiz.
            </p>
          </div>
        ) : (
          <>
            {/* Main layout */}
            <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">

              {/* Question section */}
              <section className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl sm:p-8">

                {/* Progress */}
                <div className="mb-8">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-slate-400">
                      Question Progress
                    </span>

                    <span className="text-sm font-bold text-blue-400">
                      {Math.round(progress)}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Question number */}
                <div className="mb-5">
                  <span className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-sm font-semibold text-blue-400">
                    Question {currentQuestionIndex + 1}
                  </span>
                </div>

                {/* Question text */}
                <h2 className="mb-8 text-xl font-bold leading-relaxed sm:text-2xl">
                  {currentQuestion.questions}
                </h2>

                {/* Answer options */}
                <div className="space-y-4">
                  {currentQuestion.options.map((option, optionIndex) => {
                    const isSelected =
                      answers[currentQuestion._id] === optionIndex;

                    return (
                      <button
                        key={optionIndex}
                        type="button"
                        disabled={isTimeUp || submitting}
                        onClick={() => {
                          setAnswers((previousAnswers) => ({
                            ...previousAnswers,
                            [currentQuestion._id]: optionIndex,
                          }));
                        }}
                        className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 sm:p-5 ${
                          isSelected
                            ? "border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-950/30"
                            : "border-slate-700 bg-slate-800/40 hover:border-blue-500/50 hover:bg-slate-800"
                        } disabled:cursor-not-allowed disabled:opacity-60`}
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition ${
                            isSelected
                              ? "bg-blue-600 text-white"
                              : "bg-slate-700 text-slate-300 group-hover:bg-blue-600/30"
                          }`}
                        >
                          {String.fromCharCode(65 + optionIndex)}
                        </span>

                        <span className="flex-1 text-sm font-medium text-slate-200 sm:text-base">
                          {option}
                        </span>

                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                            isSelected
                              ? "border-blue-500 bg-blue-500"
                              : "border-slate-600"
                          }`}
                        >
                          {isSelected && (
                            <span className="h-2 w-2 rounded-full bg-white" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Navigation */}
                <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-6">
                  <button
                    type="button"
                    disabled={currentQuestionIndex === 0 || isTimeUp || submitting}
                    onClick={() =>
                      setCurrentQuestionIndex((previous) => previous - 1)
                    }
                    className="rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    ← Previous
                  </button>

                  {currentQuestionIndex < questions.length - 1 ? (
                    <button
                      type="button"
                      disabled={isTimeUp || submitting}
                      onClick={() =>
                        setCurrentQuestionIndex((previous) => previous + 1)
                      }
                      className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition hover:brightness-110 disabled:opacity-40"
                    >
                      Next Question →
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={isTimeUp || submitting}
                      onClick={handleSubmitQuiz}
                      className="rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-green-950/30 transition hover:brightness-110 disabled:opacity-40"
                    >
                      {submitting ? "Submitting..." : "Submit Quiz ✓"}
                    </button>
                  )}
                </div>
              </section>

              {/* Sidebar */}
              <aside className="space-y-6">

                {/* Circular timer */}
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-center">
                  <p className="mb-5 text-sm font-semibold uppercase tracking-wider text-slate-400">
                    Time Remaining
                  </p>

                  <div className="flex justify-center">
                    <CountdownCircleTimer
                      key={quizId}
                      isPlaying={!isTimeUp && !submitting && !result}
                      duration={quizDuration}
                      initialRemainingTime={quizDuration}
                      colors={timeLeft <= 60 ? "#ef4444" : "#3b82f6"}
                      trailColor="#1e293b"
                      strokeWidth={8}
                      size={150}
                      onUpdate={(remainingTime) => {
                        setTimeLeft(Math.ceil(remainingTime));
                      }}
                      onComplete={() => {
                        handleSubmitQuiz();
                        return { shouldRepeat: false };
                      }}
                    >
                      {({ remainingTime }) => {
                        const minutes = Math.floor(remainingTime / 60);
                        const seconds = remainingTime % 60;

                        return (
                          <div>
                            <p
                              className={`text-3xl font-extrabold tabular-nums ${
                                remainingTime <= 60
                                  ? "text-red-400"
                                  : "text-white"
                              }`}
                            >
                              {String(minutes).padStart(2, "0")}:
                              {String(seconds).padStart(2, "0")}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              Minutes : Seconds
                            </p>
                          </div>
                        );
                      }}
                    </CountdownCircleTimer>
                  </div>

                  <p
                    className={`mt-5 text-sm font-medium ${
                      timeLeft <= 60 ? "text-red-400" : "text-slate-400"
                    }`}
                  >
                    {timeLeft <= 60
                      ? "Hurry up! Time is running out."
                      : "Manage your time wisely."}
                  </p>
                </div>

                {/* Answer summary */}
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
                  <h3 className="mb-5 font-bold">Your Progress</h3>

                  <div className="mb-6 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-green-500/10 p-3">
                      <p className="text-xs text-slate-400">Answered</p>
                      <p className="mt-1 text-2xl font-bold text-green-400">
                        {answeredCount}
                      </p>
                    </div>

                    <div className="rounded-xl bg-yellow-500/10 p-3">
                      <p className="text-xs text-slate-400">Remaining</p>
                      <p className="mt-1 text-2xl font-bold text-yellow-400">
                        {questions.length - answeredCount}
                      </p>
                    </div>
                  </div>

                  <p className="mb-4 text-sm font-medium text-slate-400">
                    Question Navigator
                  </p>

                  <div className="grid grid-cols-5 gap-2">
                    {questions.map((question, index) => {
                      const isAnswered =
                        answers[question._id] !== undefined;

                      const isCurrent = currentQuestionIndex === index;

                      return (
                        <button
                          key={question._id}
                          type="button"
                          disabled={isTimeUp || submitting}
                          onClick={() => setCurrentQuestionIndex(index)}
                          className={`flex h-10 items-center justify-center rounded-lg text-sm font-bold transition ${
                            isCurrent
                              ? "bg-blue-600 text-white ring-2 ring-blue-400 ring-offset-2 ring-offset-slate-900"
                              : isAnswered
                              ? "bg-green-500/20 text-green-400 hover:bg-green-500/30"
                              : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                          } disabled:cursor-not-allowed`}
                        >
                          {index + 1}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 space-y-2 text-xs text-slate-400">
                    <p>🟢 Answered</p>
                    <p>⚪ Not answered</p>
                    <p>🔵 Current question</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleSubmitQuiz}
                    disabled={submitting || isTimeUp}
                    className="mt-7 w-full rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 px-5 py-3 font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : "Submit Quiz"}
                  </button>
                </div>
              </aside>
            </div>
          </>
        )}

        {submitting && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#080d1a]/90 backdrop-blur-sm">
            <div className="text-center">
              <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-500" />
              <p className="text-lg font-semibold text-white">
                Submitting your quiz...
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Please wait while we calculate your result.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
