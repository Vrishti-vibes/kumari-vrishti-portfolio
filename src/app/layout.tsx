import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "Kumari Vrishti | AI Developer & Creative Technologist",
  description:
    "Portfolio of Kumari Vrishti — AI Developer | Python | Machine Learning. Building intelligent systems with LLMs, RAG architectures, AI agents, and full-stack applications.",
  keywords: [
    "Kumari Vrishti",
    "AI Developer",
    "Python",
    "Machine Learning",
    "Generative AI",
    "Large Language Models",
    "RAG",
    "AI Agents",
    "Full-Stack AI Applications",
  ],
  authors: [{ name: "Kumari Vrishti" }],
  openGraph: {
    title: "Kumari Vrishti | AI Developer & Creative Technologist",
    description:
      "Building intelligent systems. Designing meaningful digital experiences.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kumari Vrishti | AI Developer Series",
    description:
      "Portfolio showcasing Artificial Intelligence, Machine Learning, Generative AI, LLMs, RAG, and full-stack applications.",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#090909] text-[#F3EAE0] antialiased">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
