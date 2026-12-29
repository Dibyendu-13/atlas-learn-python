import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

const pyodide = JSON.parse(readFileSync("node_modules/pyodide/package.json", "utf8")).version;
const production = process.env.NODE_ENV === "production";

const config: NextConfig = {
  // The published site is plain files, so any static host can serve it.
  output: production ? "export" : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_PYODIDE: pyodide },
  // Published headers live in public/_headers. These are the same ones for local development.
  ...(production
    ? {}
    : {
        headers: async () => [
          {
            source: "/:path*",
            headers: [
              { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
              { key: "Cross-Origin-Embedder-Policy", value: "require-corp" },
            ],
          },
        ],
      }),
};

export default config;
