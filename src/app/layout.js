import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionWrapper from "@/components/SessionWrapper";


const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Fetch me a Coffee - Fund your projects with coffee",
  description: "This website is a crowdfunding platform for creators",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="[background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]   text-white">
        <SessionWrapper>
        <Navbar />
        <div className="min-h-screen  [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]">
          <div className="absolute inset-0 -z-10 h-full w-full items-center
           px-5 py-24 text-white"></div>
        
        {children}
        </div>
        <Footer />
        </SessionWrapper>
      </body>
    </html>
  );
}
