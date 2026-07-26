import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { MainNav } from "@/components/ui/MainNav";
import { Preloader } from "@/components/ui/Preloader";
import { SmoothScroll } from "@/components/ui/SmoothScroll";

const body = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dushyant Dewangan | Software Developer",
  description:
    "Portfolio of Dushyant Dewangan, building backend systems, AI agent workflows, and full-stack products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${body.variable} ${mono.variable}`}>
        <SmoothScroll />
        <Preloader />
        <CustomCursor />
        <MainNav />
        <div className="noise" aria-hidden />
        <main className="page-shell">{children}</main>
      </body>
    </html>
  );
}
