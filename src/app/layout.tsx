import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Hilmy Abiyyu — Full-Stack Web Developer & UI/UX Enthusiast",
  description:
    "Portfolio of Hilmy Abiyyu — Informatics Student at Universitas Paramadina, Full-Stack Web Developer, and UI/UX Design enthusiast.",
  openGraph: {
    title: "Hilmy Abiyyu — Portfolio",
    description:
      "Informatics Student at Universitas Paramadina | Full-Stack Web Development | UI/UX Design",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#FFFFFF] text-[#1D1D1F] selection:bg-[#0071E3]/15 selection:text-[#0071E3]">
        {children}
      </body>
    </html>
  );
}
