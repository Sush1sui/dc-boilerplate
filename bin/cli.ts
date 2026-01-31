#!/usr/bin/env bun

import { execSync } from "child_process";
import fs from "fs";
import path, { dirname } from "path";

function printHelp() {
  console.log(
    "Usage: dc-boilerplate <directory-name>\n\nClones the dc-boilerplate repo into <directory-name> and installs dependencies.",
  );
}

const argv = process.argv.slice(2);
if (argv.length === 0 || argv[0] === "-h" || argv[0] === "--help") {
  printHelp();
  process.exit(0);
}

const dirName = argv[0];
const repo = "https://github.com/Sush1sui/dc-boilerplate.git";

const run = (cmd: string) => {
  try {
    execSync(cmd, { stdio: "inherit" });
    return true;
  } catch (e) {
    console.error(`Failed: ${cmd}`);
    return false;
  }
};

console.log(`Cloning ${repo} into ${dirName}...`);
if (!run(`git clone --depth 1 ${repo} ${dirName}`)) process.exit(1);
if (!dirname || dirname.length === 0) process.exit(1);

const cwd = path.resolve(process.cwd(), dirName!);
if (!fs.existsSync(cwd)) {
  console.error(`Directory ${cwd} not found after clone.`);
  process.exit(1);
}

// Remove installer `bin/` folder from the cloned template so the user's new project
// doesn't include this CLI.
const binPath = path.join(cwd, "bin");
if (fs.existsSync(binPath)) {
  try {
    if (typeof fs.rmSync === "function") {
      fs.rmSync(binPath, { recursive: true, force: true });
    } else {
      (fs as any).rmdirSync(binPath, { recursive: true });
    }
    console.log("Removed installer 'bin/' from cloned project.");
  } catch (e) {
    console.warn("Could not remove bin/ from cloned project:", e);
  }
}

// Install dependencies: prefer bun if available, otherwise npm
let installer = "npm install";
try {
  execSync("bun -v", { stdio: "ignore" });
  installer = "bun install";
} catch {
  installer = "npm install";
}

console.log(`Installing dependencies with ${installer}...`);
if (!run(`cd ${cwd} && ${installer}`)) process.exit(1);

console.log("Done. To get started:");
console.log(`  cd ${dirName}`);
console.log("  bun run dev  # or npm start");
