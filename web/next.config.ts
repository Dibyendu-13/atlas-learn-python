import { readFileSync } from "node:fs";
import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

const pyodide = JSON.parse(readFileSync("node_modules/pyodide/package.json", "utf8")).version;
const production = process.env.NODE_ENV === "production";

// `npm run dev` prints a Network address too. Next.js blocks its own scripts there unless it is listed.
const addresses = Object.values(networkInterfaces()).flatMap((list) =>
  (list ?? []).filter((x) => x.family === "IPv4").map((x) => x.address),
);

const config: NextConfig = {
  // The published site is plain files, so any static host can serve it.
  output: production ? "export" : undefined,
  allowedDevOrigins: addresses,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_PYODIDE: pyodide },
};

export default config;
