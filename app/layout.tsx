import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import SmoothScroll from "./components/ui/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Runexo | AI Infrastructure Made Simple",
  description: "Runexo delivers instant access to enterprise-grade GPUs with zero setup, persistent storage, and seamless AI app support. Scale from solo projects to enterprise workloads with transparent pricing and 24/7 support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-inter bg-black1 antialiased`}>
        {/* <SmoothScroll /> */}
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
