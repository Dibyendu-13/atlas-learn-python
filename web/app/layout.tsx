import "@fontsource-variable/atkinson-hyperlegible-next/wght.css";
import "@fontsource-variable/atkinson-hyperlegible-mono/wght.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL ?? "http://localhost:4173"),
  title: { default: "Python Developer Bootcamp", template: "%s | Python Developer Bootcamp" },
  description:
    "Learn Python from zero in your browser. Run every example, step through it line by line, and get your exercises checked.",
};
export const viewport: Viewport = { themeColor: "#0f1724", colorScheme: "dark" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to the content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer>
          <p>
            Your progress is saved in this browser only. Python runs on your own device, so your
            code is never sent anywhere.
          </p>
        </footer>
      </body>
    </html>
  );
}
