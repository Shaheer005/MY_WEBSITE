import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shaheer Ahmed | Full-Stack Security Engineer",
  description:
    "Full-stack security engineer building tools that protect. Expertise in vulnerability scanning, web development, and security consulting.",
  keywords:
    "security, cybersecurity, full-stack developer, vulnerability scanning, ethical hacker, Shaheer Ahmed",
  authors: [{ name: "Shaheer Ahmed" }],
  openGraph: {
    title: "Shaheer Ahmed | Full-Stack Security Engineer",
    description: "Building security tools that actually work.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
