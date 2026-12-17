import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { build } from "vite";

const name = "lyssna-lyrics-local.mjs";
await build({
  build: {
    outDir: "dist/local",
    lib: { entry: "src/local.ts", formats: ["es"], fileName: () => name },
    rolldownOptions: { output: { codeSplitting: false } },
  },
});

const configDir = process.env.SPICETIFY_CONFIG ?? (process.platform === "win32"
  ? join(process.env.APPDATA ?? join(homedir(), "AppData", "Roaming"), "spicetify")
  : join(process.env.XDG_CONFIG_HOME ?? join(homedir(), ".config"), "spicetify"));
const extensions = join(configDir, "Extensions");
mkdirSync(extensions, { recursive: true });
copyFileSync(join("dist", "local", name), join(extensions, name));
execFileSync("spicetify", ["config", "extensions", name], { stdio: "inherit" });
execFileSync("spicetify", ["apply"], { stdio: "inherit" });
