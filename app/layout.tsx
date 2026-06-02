import type { Metadata } from "next";
import { Saira, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const saira = Saira({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-saira",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-code-pro",
});

export const metadata: Metadata = {
  title: "Word Generator",
  description: "A robust full-stack application to generate and persist dictionary words dynamically.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${saira.variable} ${sourceCodePro.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-text selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
