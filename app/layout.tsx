import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Squares from "@/components/Squares";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "arial"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  title: "Taqy Nabil Adriano - Front End Developer",
  description: "Portfolio website dari Taqy Nabil Adriano, seorang Front End Developer yang passionate dalam menciptakan web experiences yang indah dan user-friendly dengan teknologi modern.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="squares-background">
          <Squares
            speed={0.15}
            squareSize={40}
            direction="diagonal"
            borderColor="oklch(0.65 0.25 230 / 8%)"
            hoverFillColor="oklch(0.6 0.22 230 / 15%)"
          />
        </div>
        {children}
      </body>
    </html>
  );
}
