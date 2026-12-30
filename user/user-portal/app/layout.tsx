import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://quiz-management-nu.vercel.app"),

  title: {
    default: "QuizMaster - Online Quizzes & Knowledge Tests",
    template: "%s | QuizMaster",
  },

  description:
    "Discover interactive quizzes, test your knowledge, improve your skills and track your learning journey with QuizMaster.",

  keywords: [
    "QuizMaster",
    "online quizzes",
    "free online quizzes",
    "knowledge tests",
    "educational quizzes",
    "online learning",
  ],

  openGraph: {
    title: "QuizMaster - Online Quizzes & Knowledge Tests",
    description:
      "Challenge your mind with interactive quizzes and track your learning journey.",
    url: "https://quiz-management-nu.vercel.app",
    siteName: "QuizMaster",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "QuizMaster - Online Quizzes",
    description:
      "Discover interactive quizzes and test your knowledge with QuizMaster.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
