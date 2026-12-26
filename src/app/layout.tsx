import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "@/components/ui/sonner";

const siteUrl = "https://alok-sde.vercel.app";
const title = "Alok Kumar Panday | Backend & Full-Stack Developer";
const description =
  "Portfolio of Alok Kumar Panday, a software engineer building backend APIs, web applications, and mobile apps with PHP, React, Next.js, and Flutter.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Alok Kumar Panday", url: siteUrl }],
  alternates: { canonical: "/" },
  verification: { google: "cdNXv4TT6nkcCPylpwxsTuOQVxrSxxoGLKKftre_yZs" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Alok Kumar Panday",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <AuthProvider>
          {children}
          <Toaster richColors position="top-right" />
        </AuthProvider>
      </body>
    </html>
  );
}
