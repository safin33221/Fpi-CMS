import type { Metadata, Viewport } from "next";
import { Geist_Mono, Hind_Siliguri, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "react-hot-toast";
import PwaRegistrar from "@/components/pwa/PwaRegistrar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fpi-cms.vercel.app"),

  title: {
    default: "FPI CMS — Feni Polytechnic Institute",
    template: "%s | FPI CMS",
  },

  description:
    "FPI CMS is a smart campus management system for Feni Polytechnic Institute, providing student management, academic administration, QR-based attendance, and centralized campus operations.",

  applicationName: "FPI CMS",

  keywords: [
    "FPI CMS",
    "Feni Polytechnic Institute",
    "Feni Polytechnic",
    "FPI",
    "Campus Management System",
    "Smart Campus",
    "Student Management System",
    "Academic Management System",
    "QR Attendance",
    "Student Attendance",
    "Polytechnic Management System",
  ],

  authors: [
    {
      name: "Team Nexus",
    },
  ],

  creator: "Team Nexus",
  publisher: "Feni Polytechnic Institute",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "FPI CMS",
    title: "FPI CMS — Feni Polytechnic Institute",
    description:
      "Smart campus management system for Feni Polytechnic Institute with student management, academic administration, and QR-based attendance.",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FPI CMS — Feni Polytechnic Institute",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "FPI CMS — Feni Polytechnic Institute",
    description:
      "Smart campus management system for Feni Polytechnic Institute with student management, academic administration, and QR-based attendance.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "FPI Campus",
  },

  category: "education",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#3730A3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full bg-background text-foreground font-sans antialiased",
        inter.variable,
        hindSiliguri.variable,
        geistMono.variable
      )}
      style={{ colorScheme: "light" }}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-background text-foreground font-sans"
      >
        {children}
        <PwaRegistrar />

        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 3500,
            style: {
              background: "#FFFFFF",
              color: "#0F172A",
              border: "1px solid #E2E8F0",
              borderRadius: "8px",
              fontSize: "13px",
              boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
            },
          }}
        />
      </body>
    </html>
  );
}