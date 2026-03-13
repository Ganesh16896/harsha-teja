import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Harsha Teja Belide | Data Analyst & Data Scientist",
  description: "Senior Data Analyst specialized in SQL, Python, and Azure. Master of Science in Data Science.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased bg-[#121212] text-[#ededed]`}>
        {children}
      </body>
    </html>
  );
}
