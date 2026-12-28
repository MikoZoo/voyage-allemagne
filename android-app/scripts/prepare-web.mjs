// Copie l'appli (dossier ../v1) dans www/ pour Capacitor, sans modifier v1.
import fs from "node:fs";
import path from "node:path";
const src = path.resolve("..", "v1"), out = path.resolve("www");
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });
const icon = path.resolve("..", "icon.svg");
if (fs.existsSync(icon)) fs.copyFileSync(icon, path.join(out, "icon.svg"));
fs.rmSync(path.join(out, "sw.js"), { force: true });
for (const f of ["index.html", "manifest.json"]) {
  const p = path.join(out, f);
  if (fs.existsSync(p)) fs.writeFileSync(p, fs.readFileSync(p, "utf8").split("../icon.svg").join("icon.svg"));
}
console.log("www prêt :", fs.readdirSync(out).length, "fichiers");
