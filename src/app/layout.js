import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "Grytt | Premium Dark Fitness Platform for Trainers & Lifters",
  description: "Grytt is a dark-first fitness platform built for trainers and the people they coach.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#000000] text-white">{children}</body>
    </html>
  );
}

