import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/sidebar";

export const metadata: Metadata = {
  title: "Founder Intelligence Monitor",
  description: "Demo portfolio project by Goyal"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-background text-text-primary">
          <Sidebar />
          <main className="ml-[240px] min-h-screen p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
