#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, renameSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const rootDir = resolve(import.meta.dirname, "..");
const releaseDir = resolve(rootDir, "releases");
const pkgJson = JSON.parse(readFileSync(resolve(rootDir, "package.json"), "utf8"));
if (pkgJson.name !== "@qq/luma-ui") {
  throw new Error(`[pack-ui] package.json name must be @qq/luma-ui, got ${pkgJson.name}`);
}
const tarballName = `qq-ui-custom-${pkgJson.version}.tgz`;
const targetPath = resolve(releaseDir, tarballName);
const childEnv = { ...process.env, COREPACK_ENABLE_DOWNLOAD_PROMPT: "0" };

mkdirSync(releaseDir, { recursive: true });
rmSync(targetPath, { force: true });

console.log(`[pack-ui] Building @qq/luma-ui v${pkgJson.version}...`);
execFileSync("npm", ["run", "build:lib"], {
  cwd: rootDir,
  env: childEnv,
  stdio: "inherit"
});

for (const entry of readdirSync(releaseDir)) {
  if (entry.endsWith(".tgz")) {
    rmSync(resolve(releaseDir, entry), { force: true });
  }
}

console.log(`[pack-ui] Packing into ${targetPath}...`);
execFileSync("npm", ["pack", "--pack-destination", releaseDir], {
  cwd: rootDir,
  env: childEnv,
  stdio: "inherit"
});

const produced = readdirSync(releaseDir).filter((entry) => entry.endsWith(".tgz"));
if (produced.length !== 1) {
  throw new Error(`[pack-ui] expected exactly 1 tarball in ${releaseDir}, got ${produced.join(", ") || "none"}`);
}
const packedPath = resolve(releaseDir, produced[0]);
if (packedPath !== targetPath) {
  renameSync(packedPath, targetPath);
}
console.log(`[pack-ui] Done: ${targetPath}`);
