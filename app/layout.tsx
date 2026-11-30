import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import Preloader from "@/components/Preloader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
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
        <Preloader />
        {children}
      </body>
    </html>
  );
}
