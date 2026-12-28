// Ajoute les autorisations utiles (position, appareil photo) au projet Android généré.
import fs from "node:fs";
const p = "android/app/src/main/AndroidManifest.xml";
let x = fs.readFileSync(p, "utf8");
const want = ["android.permission.ACCESS_COARSE_LOCATION", "android.permission.ACCESS_FINE_LOCATION", "android.permission.CAMERA"];
let add = "";
for (const w of want) if (!x.includes(w)) add += `    <uses-permission android:name="${w}" />\n`;
if (add) x = x.replace("</manifest>", add + "</manifest>");
fs.writeFileSync(p, x);
console.log("autorisations ajoutées :", add ? add.trim().split("\n").length : 0);
