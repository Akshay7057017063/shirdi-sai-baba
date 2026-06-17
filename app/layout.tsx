import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Shirdi Sai Baba Travels | Shirdi Tour Packages",
  description:
    "Book Shirdi Sai Baba tour packages, cab services, hotel booking, group tours, and darshan assistance with Shirdi Sai Baba Travels.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}