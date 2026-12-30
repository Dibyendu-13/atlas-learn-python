import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import { themeScript } from "@/components/Theme";

// Next.js also makes matching fallback fonts from these, so text does not jump when they arrive.
const display = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-display",
});
const sans = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-sans",
});
const mono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-mono",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL ?? "http://localhost:4173"),
  title: { default: "Atlas: learn Python by writing it", template: "%s | Atlas" },
  description:
    "Learn Python from zero in your browser. Watch a short cartoon, run every example, step through it line by line, and get your exercises checked.",
  openGraph: { siteName: "Atlas", type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = {
  themeColor: "#0c0d0f",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to the content
        </a>
        <Header />
        <p className="blocked">
          <strong>The scripts on this page did not start, so buttons and the editor will not work.</strong>{" "}
          Reload first. If this message returns, allow JavaScript for this address in your browser&apos;s
          site settings, or pause any script blocker.
        </p>
        <main id="main">{children}</main>
        <footer className="night">
          <div>
            <p>
              <strong>Atlas</strong>
              Your progress is saved in this browser only, so{" "}
              <Link href="/progress/">keep a copy</Link>. Python runs on your own device, so your
              code is never sent anywhere.
            </p>
            <nav aria-label="Footer">
              <Link href="/course/">Course</Link>
              <Link href="/playground/">Playground</Link>
              <Link href="/review/">Review</Link>
              <Link href="/progress/">Your progress</Link>
              <a href="/downloads/course-files.zip" download>Course files</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
