import type { Metadata } from "next";
import "./globals.css";
import { StringTuneManager } from "@/components/StringTuneManager";

export const metadata: Metadata = {
  title: "Anshul Khandar | Backend & AI Developer",
  description: "A kinetic cyber-editorial portfolio of Anshul Khandar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StringTuneManager />
        {children}
      </body>
    </html>
  );
}
