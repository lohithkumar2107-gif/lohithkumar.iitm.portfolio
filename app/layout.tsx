import type { Metadata } from "next";
import { Figtree, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import { WelcomeIntro } from "@/components/welcome-intro";
import { ScrollFX } from "@/components/scroll-fx";
import { FloatingNav } from "@/components/floating-nav";
import { CursorGlow } from "@/components/cursor-glow";

const INTRO_GATE = `try{if(matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("lk-intro")==="1")document.documentElement.setAttribute("data-intro","skip")}catch(e){}`;

const inter = Inter({
  variable: "--font-inter",
  weight: ["900"],
  subsets: ["latin"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  weight: ["400", "600"],
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Lohith Kumar R — Embedded Systems & Hardware R&D",
  description:
    "Portfolio of Lohith Kumar R: Embedded Systems, Electronics Hardware, Flight Computer Development, and R&D.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${figtree.variable} ${ibmPlexMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <link rel="preload" as="image" href="/portrait.webp" fetchPriority="high" />
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#080B18] text-[#F4F7FF]">
        <a href="#main-content" className="lk-skip-link">
          Skip to main content
        </a>
        <ScrollFX />
        <CursorGlow />
        <FloatingNav />
        {children}
        <WelcomeIntro />
      </body>
    </html>
  );
}
