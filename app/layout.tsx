import type { Metadata, Viewport } from "next";
import { Geist, Inter } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import QuizModal from "@/components/QuizModal";
import "./globals.css";

const display = Geist({ subsets: ["latin"], variable: "--ff-display" });
const bodyFont = Inter({ subsets: ["latin"], variable: "--ff-body" });

export const viewport: Viewport = {
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://browser-supply-clone-alpha.vercel.app"),
  title: {
    default: "Browser.supply — Premium Framer templates",
    template: "%s — Browser.supply",
  },
  description:
    "Pick, edit, publish. Premium Framer websites built to drive results — no back-and-forth with AI.",
  applicationName: "Browser.supply",
  authors: [{ name: "Faris Saifullah" }],
  creator: "Faris Saifullah",
  keywords: [
    "framer templates",
    "website templates",
    "landing page templates",
    "web design",
    "browser.supply",
    "next.js",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Browser.supply",
    locale: "en_US",
    url: "/",
    title: "Browser.supply — Premium Framer templates",
    description:
      "Pick, edit, publish. Premium Framer websites built to drive results.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Browser.supply — Premium Framer templates",
    description:
      "Pick, edit, publish. Premium Framer websites built to drive results.",
  },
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
