import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Vishal S — Web Developer & Designer",
    template: "%s — Vishal S",
  },
  description:
    "Vishal S is a Chennai-based web developer and designer building fast, expressive websites and full-stack applications.",
  keywords: [
    "Vishal S",
    "web developer Chennai",
    "freelance web developer",
    "Next.js developer",
    "React developer",
    "full-stack developer",
    "portfolio",
  ],
  authors: [{ name: "Vishal S" }],
  creator: "Vishal S",
  openGraph: {
    title: "Vishal S — Web Developer & Designer",
    description:
      "Fast, expressive websites and web applications. Designed and built in Chennai, India.",
    type: "website",
    locale: "en_IN",
    siteName: "Vishal S",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishal S — Web Developer & Designer",
    description:
      "Fast, expressive websites and web applications. Designed and built in Chennai, India.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a09",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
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
          rel="preload"
          href="/fonts/anton-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/archivo-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <noscript>
          <style>{`
            .intro { display: none !important; }
            .reveal, .enter, .enter-scale { opacity: 1 !important; transform: none !important; }
            .mask-reveal, .mask-reveal-x, .line-reveal > span, .enter-clip {
              clip-path: none !important;
              transform: none !important;
            }
          `}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-red focus:px-5 focus:py-3 focus:text-[0.7rem] focus:font-semibold focus:uppercase focus:tracking-[0.1em] focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
