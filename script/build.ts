import esbuild from "esbuild";
import { execSync } from "child_process";
import path from "path";
import fs from "fs";

const __dirname = path.dirname(new URL(import.meta.url).pathname);
const rootDir = path.resolve(__dirname, "..");

console.log("Starting build process...");

// 1. Clean dist directory
const distDir = path.join(rootDir, "dist");
if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
}

// 2. Build frontend using Vite
console.log("Building frontend...");
execSync("npx vite build", { stdio: "inherit", cwd: rootDir });

// 3. Build backend using esbuild
console.log("Building backend server...");
esbuild.buildSync({
  entryPoints: [path.join(rootDir, "server", "index.ts")],
  outfile: path.join(rootDir, "dist", "index.js"),
  bundle: true,
  platform: "node",
  target: "node20",
  format: "esm",
  external: [
    "pg-native",
    "mock-aws-s3",
    "aws-sdk",
    "nock",
    ...Object.keys(JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8")).dependencies || {})
  ],
  sourcemap: true,
});

console.log("Build completed successfully!");
