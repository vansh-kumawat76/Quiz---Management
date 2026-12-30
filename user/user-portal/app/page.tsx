
import QuizList from "./components/QuizList";

const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "QuizMaster",
    description:
        "Discover interactive quizzes, test your knowledge, improve your skills and track your learning journey.",
    inLanguage: "en-IN",
};

export default function Home() {
    return (
        <>
            {/* SEO Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(schemaData),
                }}
            />

            <main className="relative min-h-screen overflow-hidden bg-[#080B16] text-white">

                {/* Background Effects */}
                <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
                <div className="pointer-events-none absolute -right-40 top-80 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />

                {/* Navbar */}
                <nav className="relative z-10 border-b border-white/10 bg-[#080B16]/80 backdrop-blur-xl">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">

                        <a href="/" className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-xl font-black shadow-lg shadow-blue-500/20">
                                Q
                            </div>

                            <div>
                                <div className="text-xl font-bold tracking-wide">
                                    Quiz<span className="text-blue-400">Master</span>
                                </div>

                                <p className="text-[10px] uppercase tracking-[3px] text-slate-500">
                                    Learn. Practice. Grow.
                                </p>
                            </div>
                        </a>

                        <div className="flex items-center gap-3 sm:gap-5">
                            <a
                                href="/"
                                className="hidden text-sm font-medium text-slate-300 transition hover:text-blue-400 sm:block"
                            >
                                Home
                            </a>

                            <a
                                href="/history"
                                className="rounded-xl border border-violet-400/30 bg-violet-500/10 px-4 py-2.5 text-sm font-semibold text-violet-300 transition hover:border-violet-400 hover:bg-violet-500/20"
                            >
                                Quiz History
                            </a>

                            <a
                                href="#quizzes"
                                className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:scale-105 sm:px-5"
                            >
                                Explore Quizzes
                            </a>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <section className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-5 pb-20 pt-24 text-center sm:px-8 sm:pt-32">

                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
                        Your journey to smarter learning starts here
                    </div>

                    <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                        Challenge Your Mind.
                        <span className="mt-2 block bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
                            Unlock Your Potential.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                        Discover interactive quizzes, test your knowledge,
                        improve your skills and track your learning journey
                        with QuizMaster.
                    </p>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                        <a
                            href="#quizzes"
                            className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 font-semibold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1 hover:shadow-blue-500/30"
                        >
                            Explore Quizzes →
                        </a>

                        <a
                            href="#features"
                            className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-slate-300 transition hover:bg-white/10"
                        >
                            Discover Features
                        </a>
                    </div>

                    {/* Feature Highlights */}
                    <div
                        id="features"
                        className="mt-20 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3"
                    >
                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-left backdrop-blur-xl">
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-2xl">
                                ⚡
                            </div>
                            <h3 className="font-bold">Timed Challenges</h3>
                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Challenge yourself with time-based quizzes.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-left backdrop-blur-xl">
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-2xl">
                                🎯
                            </div>
                            <h3 className="font-bold">Test Your Skills</h3>
                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Practice questions and improve your knowledge.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-left backdrop-blur-xl">
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-2xl">
                                📈
                            </div>
                            <h3 className="font-bold">Track Performance</h3>
                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Review your results and monitor progress.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Quiz Section */}
                <section
                    id="quizzes"
                    className="relative z-10 mx-auto max-w-7xl scroll-mt-10 px-5 pb-24 sm:px-8"
                >
                    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-blue-400">
                                Start Learning
                            </p>

                            <h2 className="text-3xl font-bold sm:text-4xl">
                                Explore Available Quizzes
                            </h2>

                            <p className="mt-3 text-slate-400">
                                Choose a quiz and put your knowledge to the test.
                            </p>
                        </div>

                        <span className="w-fit rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-400">
                            Available Challenges
                        </span>
                    </div>

                    <QuizList />
                </section>

                {/* Footer */}
                <footer className="relative z-10 border-t border-white/10 bg-[#060914]">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:px-8">

                        <p className="text-sm font-semibold text-slate-300">
                            QuizMaster
                        </p>

                        <p className="text-sm text-slate-500">
                            Learn something new every day.
                        </p>

                        <p className="text-xs text-slate-600">
                            © 2026 QuizMaster. All rights reserved.
                        </p>
                    </div>
                </footer>

            </main>
        </>
    );
}
