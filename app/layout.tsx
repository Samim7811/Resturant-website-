import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Dining Room | A Modern Restaurant Experience",
  description: "Discover thoughtful food, warm hospitality and memorable dining. Explore the menu, order online or reserve your table.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}