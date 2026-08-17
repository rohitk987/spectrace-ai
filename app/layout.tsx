import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpecTrace AI — Evidence-first product intelligence",
  description:
    "Turn scattered industrial product specifications into validated, commerce-ready records with claim-level evidence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
