import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";
import { PritcoFooter } from "@/components/Footer/Footer";
import { PritcoHeader } from "@/components/Header/NavigationBar";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

// Headings: Archivo, a sturdy engineering grotesque. Loaded as a variable
// font with its width axis, so display type can run condensed or expanded.
const displayFont = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

// Body and interface text: IBM Plex Sans, clear at small sizes with even figures.
const bodyFont = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PRITCO | Prioritize General Trading & Contracting",
  description:
    "PRITCO is a trading and contracting company with its head office in Dubai, working mainly for energy and construction projects in the United Arab Emirates, Iraq and Saudi Arabia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks that scripts run, so intro elements can start hidden and
            animate in. Without scripts everything is simply visible. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body className="min-h-full min-w-0 flex flex-col paper-grid font-(family-name:--font-body) text-foreground antialiased">
        <PritcoHeader />
        {children}
        <CursorGlow />
        <SmoothScroll />
        <PritcoFooter />
      </body>
    </html>
  );
}
