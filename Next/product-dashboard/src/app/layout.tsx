import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/custom_components/Navbar";

export const metadata: Metadata = {
  title: "Product Inventory Dashboard",
  description: "Manage products, stock and categories",
};

// page dekhanor age localStorage theke theme ber kore html e "dark" class lagay
const themeScript = `(function(){try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }}></script>
      </head>
      <body className="min-h-screen font-sans">
        <Suspense fallback={null}>
          <Navbar></Navbar>
        </Suspense>

        {children}
      </body>
    </html>
  );
}
