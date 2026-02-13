import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 1. VIEWPORT SETTINGS (Important for mobile responsiveness)
export const viewport: Viewport = {
  themeColor: "#0f172a", // Matches bg-slate-900
  width: "device-width",
  initialScale: 1,
};

// 2. SEO METADATA
export const metadata: Metadata = {
  // Base URL for relative links (CHANGE THIS to your real domain when you deploy)
  metadataBase: new URL("https://naeemrind.github.io/"),

  title: {
    default: "Naeem Rind | Front-End Developer & UX Specialist",
    template: "%s | Naeem Rind",
  },

  description:
    "Portfolio of Naeem Rind, a Front-end Developer specializing in React, Next.js, MERN stack, and Accessible UI/UX Design.",

  keywords: [
    "Naeem Rind",
    "Front-end Developer",
    "Full Stack Developer",
    "MERN Stack",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Accessibility",
    "UX Design",
    "Web Development",
    "Portfolio",
  ],

  authors: [{ name: "Naeem Rind", url: "https://naeemrind.github.io/" }],
  creator: "Naeem Rind",

  // 3. OPEN GRAPH (For LinkedIn, Facebook, Discord, WhatsApp)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://naeemrind.github.io/",
    title: "Naeem Rind | Front-End Developer",
    description:
      "Building accessible, high-performance web applications with Next.js and the MERN stack.",
    siteName: "Naeem Rind Portfolio",
    images: [
      {
        url: "/og-image.png", // READ NOTE BELOW
        width: 1200,
        height: 630,
        alt: "Naeem Rind Portfolio Cover",
      },
    ],
  },

  // 5. ICONS
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },

  // 6. ROBOTS (Tells Google to index your site)
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
