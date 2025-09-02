import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavBar } from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AnimeVerse | Endless World of Anime",
  icons: {
    icon: "/icon_animeHUb.png",
  },
  description:
    "Embark on an exciting journey into the world of anime! From timeless classics to the latest masterpieces, AnimeVerse brings everything together to create a unique experience for every anime fan.",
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
        <>
          {" "}
          <NavBar />
          {children}
        </>
      </body>
    </html>
  );
}
