#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const args = process.argv.slice(2);
const noInstall = args.includes("--no-install");
const positional = args.filter((arg) => !arg.startsWith("--"));

const rootDir = resolve(import.meta.dirname, "..");
const pkgJson = JSON.parse(readFileSync(resolve(rootDir, "package.json"), "utf8"));
const tarballName = `qq-ui-custom-${pkgJson.version}.tgz`;
const packedTarball = resolve(rootDir, "releases", tarballName);

const targetArg = positional[0];
const defaultRepo = resolve(rootDir, "../qq-fastapi-builder");
const targetRepo = targetArg ? resolve(process.cwd(), targetArg) : defaultRepo;

if (!existsSync(targetRepo)) {
  console.error(`[sync-to-matrix] Target repository not found: ${targetRepo}`);
  process.exit(1);
}
if (!existsSync(resolve(targetRepo, "pnpm-workspace.yaml"))) {
  console.error(`[sync-to-matrix] Target is not a pnpm workspace repository: ${targetRepo}`);
  process.exit(1);
}

function cleanChildEnv() {
  const env = { ...process.env, COREPACK_ENABLE_DOWNLOAD_PROMPT: "0" };
  delete env.COREPACK_HOME;
  delete env.PNPM_HOME;
  delete env.XDG_CACHE_HOME;
  delete env.XDG_DATA_HOME;
  return env;
}

execFileSync(process.execPath, [resolve(rootDir, "scripts/pack-ui.mjs")], {
  cwd: rootDir,
  env: cleanChildEnv(),
  stdio: ["ignore", "inherit", "inherit"]
});

const vendorDir = resolve(targetRepo, "vendor");
mkdirSync(vendorDir, { recursive: true });

for (const entry of readdirSync(vendorDir)) {
  if (/^qq-ui-custom-.*\.tgz$/.test(entry) && entry !== tarballName) {
    rmSync(resolve(vendorDir, entry), { force: true });
    console.log(`[sync-to-matrix] Removed stale ${entry}`);
  }
}

const destPath = resolve(vendorDir, tarballName);
copyFileSync(packedTarball, destPath);
console.log(`[sync-to-matrix] Synced ${tarballName} -> ${destPath}`);

const matrixPkgPath = resolve(targetRepo, "apps/matrix/package.json");
if (!existsSync(matrixPkgPath)) {
  console.error(`[sync-to-matrix] Missing apps/matrix/package.json in ${targetRepo}`);
  process.exit(1);
}
const expectedSpec = `file:../../vendor/${tarballName}`;
const raw = readFileSync(matrixPkgPath, "utf8");
const matrixPkg = JSON.parse(raw);
const prevSpec = matrixPkg.dependencies?.["@qq/luma-ui"];

if (prevSpec !== expectedSpec) {
  const updated = raw.replace(
    /"@qq\/luma-ui"\s*:\s*"[^"]*"/,
    `"@qq/luma-ui": "${expectedSpec}"`
  );
  if (updated === raw) {
    matrixPkg.dependencies = matrixPkg.dependencies ?? {};
    matrixPkg.dependencies["@qq/luma-ui"] = expectedSpec;
    writeFileSync(matrixPkgPath, `${JSON.stringify(matrixPkg, null, 2)}\n`);
  } else {
    writeFileSync(matrixPkgPath, updated);
  }
  console.log(
    `[sync-to-matrix] Updated apps/matrix/package.json: ${prevSpec ?? "(none)"} -> ${expectedSpec}`
  );
}

if (!noInstall) {
  console.log("[sync-to-matrix] Running pnpm install --no-frozen-lockfile...");
  execFileSync("pnpm", ["install", "--no-frozen-lockfile"], {
    cwd: targetRepo,
    env: cleanChildEnv(),
    stdio: ["ignore", "inherit", "inherit"]
  });
}
