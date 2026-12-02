import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { profile } from "@/data/profile";
import { MotionConfig } from "framer-motion";
import Preloader from "@/components/Preloader";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-geist",
  display: "swap",
  weight: "100 900",
});
const mono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  variable: "--font-mono",
  display: "swap",
  weight: "400 800",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.displayName} — ${profile.role}`,
    template: `%s — ${profile.displayName}`,
  },
  description: profile.tagline,
  keywords: [
    "Full-Stack Developer",
    "Web Developer",
    "Backend Developer",
    "Next.js",
    "React",
    "Indonesia",
    "Portfolio",
  ],
  authors: [{ name: profile.displayName }],
  openGraph: {
    type: "website",
    url: profile.siteUrl,
    title: `${profile.displayName} — ${profile.role}`,
    description: profile.tagline,
    siteName: `${profile.displayName} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.displayName} — ${profile.role}`,
    description: profile.tagline,
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#F7F7F5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          // Runs before first paint: returning visitors never see the overlay.
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('kn_preloaded')==='1'){document.documentElement.classList.add('preloader-skip')}}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <noscript>
          {/* Reveal animations start hidden; without JS they must stay visible. */}
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionConfig reducedMotion="user">
          <Preloader />
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
