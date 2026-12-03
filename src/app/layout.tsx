import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "LMST",
  description: "LMST Architects. Logic, Matter, Space, Time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SiteHeader />
        <main className="px-[var(--outer-x)] pb-[calc(var(--outer-y)*2)] pt-[var(--header-h)]">{children}</main>
      </body>
    </html>
  );
}
