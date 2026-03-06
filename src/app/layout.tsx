import FacebookPixel from "@/components/FacebookPixel";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GlowFinity | Natural Whitening Solution",
  description: "Transform your skin with GlowFinity Black Out Whitening Body Lotion. Natural, safe, and effective.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <FacebookPixel />
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
