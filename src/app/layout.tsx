import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "./globals.css";
import "../../public/fonts/stylesheet.css";
import "../../public/fonts/thunder/stylesheet.css";
import { Layout } from "@/components/shared/layout";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "RNDR Realm - Creative Studio",
    template: "%s | RNDR Realm",
  },
  description:
    "RNDR Realm is a creative studio specializing in motion design, interactive web experiences, and cutting-edge software development",
  keywords: [
    "motion design",
    "react",
    "creative studio",
    "web development",
    "UI/UX",
    "interactive components",
    "3D web experiences",
    "animation",
  ],
  authors: [{ name: "RNDR Realm" }],
  creator: "RNDR Realm",
  publisher: "RNDR Realm",
  metadataBase: new URL("https://rndr-realm.vercel.app/"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "RNDR Realm",
    title: "RNDR Realm - Creative Studio",
    description:
      "RNDR Realm is a creative studio specializing in motion design, interactive web experiences, and cutting-edge software development",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "RNDR Realm - Creative Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RNDR Realm - Creative Studio",
    description:
      "RNDR Realm is a creative studio specializing in motion design, interactive web experiences, and cutting-edge software development",
    creator: "@rndr_realm",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="RNDR Realm RSS Feed"
          href="/feed.xml"
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <NuqsAdapter>
          <Layout>{children}</Layout>
        </NuqsAdapter>
      </body>
    </html>
  );
}
