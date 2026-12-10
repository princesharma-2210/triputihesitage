import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthGate from "@/components/AuthGate";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm", weight: ["400","500","600","700"] });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display", weight: ["500","600","700","800"] });

export const metadata: Metadata = {
  title: "Trupti Heritage | Buy, Sell, Rent Property & Home Services",
  description: "Your one-stop destination for property, home interiors, services, materials, homestays and more in Delhi NCR.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${plusJakarta.variable} font-sans`}>
        <AuthProvider>
          <AuthGate>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </AuthGate>
        </AuthProvider>
      </body>
    </html>
  );
}
