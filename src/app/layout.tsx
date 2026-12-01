import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://zeeshanalisayyed.vercel.app"),
  title: "Zeeshan Ali Sayyed | Staff Software Engineer, Mobile Platforms & Applied AI",
  description: "Staff-level software engineer and technical leader with 10+ years building cross-platform mobile SDKs, developer platforms, and AI-enabled products. Experience across 100+ production apps and 30M+ MAU scale.",
  keywords: ["Staff Software Engineer", "Lead Software Engineer", "Mobile Platform Engineer", "SDK Architect", "Android", "Kotlin", "Flutter", "React Native", "Applied AI", "AI Product Engineer", "Platform Engineering"],
  authors: [{ name: "Zeeshan Ali Sayyed" }],
  openGraph: {
    title: "Zeeshan Ali Sayyed | Staff Software Engineer",
    description: "Mobile platform engineering, SDK architecture, technical leadership, and applied AI product development.",
    url: "https://zeeshanalisayyed.vercel.app",
    siteName: "Zeeshan Ali Sayyed",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary", title: "Zeeshan Ali Sayyed | Staff Software Engineer", description: "Mobile platforms, SDK architecture, technical leadership, and applied AI." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="dark"><body className={`${inter.variable} font-sans antialiased`}>{children}</body></html>;
}
