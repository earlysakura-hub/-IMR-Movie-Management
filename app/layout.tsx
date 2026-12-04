/**
 * Name: [Xzander Perez]
 * Date: December 4, 2026
 * Description: This component provides the overall layout for the IMR movie rental website. 
 * It makes sure every page has the same design by including the navigation bar at the top, 
 * the footer at the bottom, and the same styling throughout the website. 
 * It also holds the content of each page and makes sure everything fits properly on different 
 * screen sizes.
 */

import "./globals.css";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "IMR | Internet Movies Rental Portal",
  description: "Movie database management portal for Internet Movies Rental Company",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-900 text-slate-100 antialiased">
        <Navbar />
        <main className="grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}