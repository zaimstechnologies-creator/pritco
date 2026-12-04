import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";
import { PritcoFooter } from "@/components/Footer/Footer";
import { PritcoHeader } from "@/components/Header/NavigationBar";
import { CursorGlow } from "@/components/ui/CursorGlow";
import "./globals.css";

// Headings: Archivo, a sturdy engineering grotesque.
const displayFont = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
    >
      <body className="min-h-full min-w-0 flex flex-col paper-grid font-(family-name:--font-body) text-foreground antialiased">
        <PritcoHeader />
        {children}
        <CursorGlow />
        <PritcoFooter />
      </body>
    </html>
  );
}
