import type { Metadata } from "next";
// import { Poppins } from "next/font/google"; // ❌ Comment this out for now
import "./globals.css";
import { Bounce, ToastContainer } from "react-toastify";
import "react-datepicker/dist/react-datepicker.css";
<<<<<<< HEAD
=======

import QueryProvider from "./providers/QueryProvider";
>>>>>>> feature/api
import { ClerkProvider } from "@clerk/nextjs";

// ❌ Temporarily commented out to avoid network timeouts during build
/*
const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});
*/

export const metadata: Metadata = {
  title: "Chanor Admin",
  description: "Chanor admin dashboard - for analytics, monitoring and support",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        {/* ✅ Replaced poppins.className with a system font stack */}
        <body className="font-sans antialiased">
          <QueryProvider>
            <main>{children}</main>
          </QueryProvider>

          <ToastContainer
            position="top-left"
            autoClose={5000}
            hideProgressBar
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            transition={Bounce}
          />
        </body>
      </html>
    </ClerkProvider>
  );
}