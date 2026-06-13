import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raas Events — Crafting Memories, Celebrating Moments",
  description:
    "Raas Events is a premier luxury event management company based in Ahmedabad, Gujarat. Weddings, corporate events, cultural celebrations, and more.",
  keywords: "event management, wedding planner, Ahmedabad, Gujarat, Raas Events, luxury events",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Cinzel:wght@400;500;600;700&family=Raleway:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}