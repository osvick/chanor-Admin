import { ClerkProvider } from "@clerk/nextjs";
import QueryProvider from "@/app/providers/QueryProvider";
import { ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css"; // Make sure your styles are here

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="font-sans antialiased">
          <QueryProvider>
            {children}
          </QueryProvider>
          <ToastContainer transition={Bounce} />
        </body>
      </html>
    </ClerkProvider>
  );
}