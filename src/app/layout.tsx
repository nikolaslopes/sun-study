import type { Metadata, Viewport } from "next";
import { Fraunces, Noto_Sans_JP, Noto_Serif_JP, Outfit } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-noto-sans-jp",
});

const notoSerifJp = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-noto-serif-jp",
});

const description = "Where the sun lands in a room.";

const thumbnail = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "SunStudy",
};

const configuredSite =
  process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;

const siteUrl = configuredSite
  ? new URL(configuredSite.startsWith("http") ? configuredSite : `https://${configuredSite}`)
  : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: "SunStudy",
  description,
  applicationName: "SunStudy",
  authors: [{ name: "Nikolas Lopes", url: "https://github.com/nikolaslopes" }],
  creator: "Nikolas Lopes",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "SunStudy",
    description,
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
    images: [thumbnail],
  },
  twitter: {
    card: "summary_large_image",
    title: "SunStudy",
    description,
    images: [thumbnail],
  },
};

export const viewport: Viewport = {
  themeColor: "#e7e1d4",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${fraunces.variable} ${notoSansJp.variable} ${notoSerifJp.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
