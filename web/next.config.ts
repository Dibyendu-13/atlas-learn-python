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
};

export default config;
