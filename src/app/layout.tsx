import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { EmojiWrapper } from "@/components/EmojiWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "From Zero to Playable | Game Dev Workshop",
  description: "A 90-minute workshop on building your first game",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  themeColor: "#0A0A0A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <EmojiWrapper>
          {children}
        </EmojiWrapper>
      </body>
    </html>
  );
}
