import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import QuizModal from "@/components/QuizModal";
import "./globals.css";

const display = Geist({ subsets: ["latin"], variable: "--ff-display" });
const bodyFont = Inter({ subsets: ["latin"], variable: "--ff-body" });

export const metadata: Metadata = {
  title: "Browser.supply — Premium Framer templates",
  description:
    "Pick, edit, publish. Premium website templates built to drive results.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${bodyFont.variable}`}>
      <body className="bg-base font-body text-primary antialiased">
        <SmoothScroll />
        <Navbar />
        {children}
        <Footer />
        <QuizModal />
      </body>
    </html>
  );
}
