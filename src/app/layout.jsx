import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Budgettree",
  description: "SaaS Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} bg-[#0B0F19] text-white`}>
        <Navbar />

        {/* PAGE CONTENT */}
        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}

