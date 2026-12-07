import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Sabona Tolasa | Full-Stack Developer",
  description:
    "Full-stack software developer (Addis Ababa University, Class of 2024, B.Sc. in Electrical & Computer Engineering). Portfolio featuring full-stack web engineering, remote work at Turing and MathMaster, realistic charcoal and pencil sketches, and a 1-page CV.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth dark`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="bg-[#05070a] text-slate-200 font-sans antialiased overflow-x-hidden selection:bg-sky-500/30 selection:text-sky-200"
      >
        {children}
      </body>
    </html>
  );
}
