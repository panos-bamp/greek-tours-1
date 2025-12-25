import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Greek Luxury Transfers - Premium Chauffeur Service in Greece",
  description: "Experience world-class chauffeur service across Greece. Airport transfers, city tours, and island transfers with professional drivers and luxury vehicles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
