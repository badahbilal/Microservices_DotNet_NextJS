import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/nav/Navbar";
import { Toaster } from "@/components/ui/toast";
import LiveNotifications from "@/context/LiveNotifications";
import { SignalRProvider } from "@/context/SignalRContext";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Carsties",
  description: "Carsties auction platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)} suppressHydrationWarning>
      <body className="bg-muted min-h-screen flex flex-col">
        <SignalRProvider>
          <Navbar />
          <main className="container mx-auto mt-8 flex flex-1 flex-col">
            {children}
          </main>
          <Toaster />
          <LiveNotifications />
        </SignalRProvider>
      </body>
    </html>
  );
}
