import type { Metadata } from "next";
import { Figtree, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import { WelcomeIntro } from "@/components/welcome-intro";
import { ScrollFX } from "@/components/scroll-fx";

const INTRO_GATE = `try{if(matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("lk-intro")==="1")document.documentElement.setAttribute("data-intro","skip")}catch(e){}`;

const inter = Inter({
  variable: "--font-inter",
  weight: ["900"],
  subsets: ["latin"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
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
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
        <noscript><style>{`.lk-intro{display:none}`}</style></noscript>
      </head>
      <body className="min-h-full flex flex-col bg-[#080B18] text-[#F4F7FF]">
        <ScrollFX />
        {children}
        <WelcomeIntro />
      </body>
    </html>
  );
}
