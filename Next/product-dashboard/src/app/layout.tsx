import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/custom_components/Navbar";

export const metadata: Metadata = {
  title: "Product Inventory Dashboard",
  description: "Manage products, stock and categories",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={null}>
          <Navbar></Navbar>
        </Suspense>

        {children}
      </body>
    </html>
  );
}
