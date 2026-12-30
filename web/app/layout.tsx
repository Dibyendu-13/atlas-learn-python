import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import type { ReactNode } from "react";
import { BoltHead } from "@/components/Bolt";
import Header from "@/components/Header";
import { themeScript } from "@/components/Theme";

// Next.js also makes matching fallback fonts from these, so text does not jump when they arrive.
const display = localFont({
  src: "../node_modules/@fontsource-variable/anek-latin/files/anek-latin-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-display",
});
const sans = localFont({
  src: "../node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-sans",
});
const mono = localFont({
  src: "../node_modules/@fontsource-variable/atkinson-hyperlegible-mono/files/atkinson-hyperlegible-mono-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-mono",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL ?? "http://localhost:4173"),
  title: { default: "Python Developer Bootcamp", template: "%s | Python Developer Bootcamp" },
  description:
    "Learn Python from zero in your browser. Watch a short cartoon, run every example, step through it line by line, and get your exercises checked.",
};
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#101a2a" },
  ],
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to the content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer className="night">
          <div>
            <BoltHead mood="happy" />
            <p>
              <strong>Python Developer Bootcamp</strong>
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
