import { spawn } from "child_process";
import fs from "fs";
import path from "path";
import os from "os";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

function getDevCwd() {
  if (!projectRoot.includes("&")) {
    return projectRoot;
  }

  const junction = path.join(path.dirname(projectRoot), "abaal-care");

  if (!fs.existsSync(junction)) {
    console.warn("[dev] Project path contains '&' — CSS may not load in dev mode.");
    console.warn(`[dev] Create junction: mklink /J "${junction}" "${projectRoot}"`);
    return projectRoot;
  }

  console.log("[dev] Using junction path:", junction);
  return junction;
}

function cleanStaleCache(cwd) {
  const dirs = [
    path.join(cwd, ".next"),
    path.join(projectRoot, ".next"),
    path.join(os.tmpdir(), "abaal-care-next"),
  ];

  for (const dir of dirs) {
    if (fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
      console.log("[dev] Cleared cache:", dir);
    }
  }
}

const cwd = getDevCwd();

if (process.argv.includes("--clean")) {
  cleanStaleCache(cwd);
}

const nextBin = path.join(cwd, "node_modules", "next", "dist", "bin", "next");
const port = process.env.PORT || "3000";

const child = spawn(process.execPath, [nextBin, "dev", "-p", port], {
  cwd,
  stdio: "inherit",
  shell: false,
});

child.on("exit", (code) => process.exit(code ?? 0));
