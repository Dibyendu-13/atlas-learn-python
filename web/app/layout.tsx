import "@fontsource-variable/anek-latin/wdth.css";
import "@fontsource-variable/atkinson-hyperlegible-next/wght.css";
import "@fontsource-variable/atkinson-hyperlegible-mono/wght.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BoltHead } from "@/components/Bolt";
import Header from "@/components/Header";
import { themeScript } from "@/components/Theme";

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
    <html lang="en" suppressHydrationWarning>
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
              Your progress is saved in this browser only. Python runs on your own device, so your
              code is never sent anywhere.
            </p>
            <nav aria-label="Footer">
              <Link href="/course/">Course</Link>
              <Link href="/playground/">Playground</Link>
              <Link href="/review/">Review</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
