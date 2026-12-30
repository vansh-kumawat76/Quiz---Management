import type { Metadata } from "next";
import QuizHistory from "../components/QuizHistory";

export const metadata: Metadata = {
    title: "Quiz History | QuizMaster",
    description: "View your previous quiz attempts and performance.",
    robots: {
        index: false,
        follow: false,
    },
};

export default function HistoryPage() {
    return <QuizHistory />;
}