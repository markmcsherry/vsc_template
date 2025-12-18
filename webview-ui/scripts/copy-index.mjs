import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.resolve(__dirname, "..", "dist");
const outDir = path.resolve(__dirname, "..", "..", "dist", "webview-ui");

function copyAll() {
  if (!fs.existsSync(srcDir)) return;

  fs.mkdirSync(outDir, { recursive: true });

  // Copy everything from webview-ui/dist -> ../dist/webview-ui
  fs.cpSync(srcDir, outDir, { recursive: true });

  // Ensure index.html is at root of outDir
  // (Vite already outputs it there, but this keeps intent clear)
}

const watch = process.argv.includes("--watch");

copyAll();

if (watch) {
  fs.watch(srcDir, { recursive: true }, () => {
    try {
      copyAll();
    } catch {
      // ignore transient write issues during rebuild
    }
  });
}
