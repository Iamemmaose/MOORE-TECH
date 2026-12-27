import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MOORE-TECH — Build what moves you forward",
  description:
    "We turn ambitious ideas into thoughtful digital products, connected systems, and experiences built for what comes next.",
  metadataBase: new URL("https://moore-tech.vercel.app"),
  openGraph: {
    title: "MOORE-TECH — Build what moves you forward",
    description:
      "A technology partner for businesses ready to move from complexity to possibility.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}