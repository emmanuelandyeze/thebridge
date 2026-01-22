import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Bridge by Obsidian | Premium Coworking Space in Akoka, Yaba",
  description: "Work, Create & Grow in the Heart of Yaba. Bridge by Obsidian offers refined coworking spaces, 24/7 power, and high-speed internet for freelancers and startups.",
  keywords: ["Coworking Yaba", "Office Space Akoka", "Shared Office Lagos", "Bridge by Obsidian", "Coworking near UNILAG"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn(inter.variable, "font-sans antialiased bg-background text-foreground min-h-screen")}>
        {children}
      </body>
    </html>
  );
}
