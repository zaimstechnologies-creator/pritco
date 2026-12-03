import type { Metadata } from "next";
import { Alata, Radio_Canada_Big } from "next/font/google";
import { PritcoFooter } from "@/components/Footer/Footer";
import { PritcoHeader } from "@/components/Header/NavigationBar";
import { CursorGlow } from "@/components/ui/CursorGlow";
import "./globals.css";

const radioCanada = Radio_Canada_Big({
  variable: "--font-radio-canada",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const alata = Alata({
  variable: "--font-alata",
  subsets: ["latin"],
  weight: "400",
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
      className={`${radioCanada.variable} ${alata.variable} h-full antialiased`}
    >
      <body className="min-h-full min-w-0 flex flex-col bg-[#FAF8FD] font-(family-name:--font-alata) text-[#1B1B1F] antialiased">
        <PritcoHeader />
        {children}
        <CursorGlow />
        <PritcoFooter />
      </body>
    </html>
  );
}
