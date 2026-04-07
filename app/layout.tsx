import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAT Mastery",
  description: "Professional SAT prep platform with question bank, testing flow, and tutoring upgrades.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
