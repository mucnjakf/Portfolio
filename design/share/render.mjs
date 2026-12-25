// Makes the pictures that other sites and devices show for the page:
//   public/og-image.png          when a link to it is shared, from share.html
//   public/apple-touch-icon.png  on the home screen of an iPhone, from icon.html
//
// node design/share/render.mjs
// It needs Microsoft Edge, or the path of Chrome in the BROWSER environment variable.
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const Browser =
  process.env.BROWSER ??
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const Pictures = [
  { page: "share.html", name: "og-image.png", width: 1200, height: 630 },
  { page: "icon.html", name: "apple-touch-icon.png", width: 180, height: 180 },
];
const profile = mkdtempSync(join(tmpdir(), "share-"));

for (const { page, name, width, height } of Pictures) {
  const target = fileURLToPath(
    new URL(`../../public/${name}`, import.meta.url),
  );
  const { status, stderr } = spawnSync(Browser, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--user-data-dir=${profile}`,
    `--window-size=${width},${height}`,
    "--virtual-time-budget=3000",
    `--screenshot=${target}`,
    new URL(page, import.meta.url).href,
  ]);

  if (status !== 0) {
    throw new Error(`${name} was not made: ${stderr}`);
  }

  console.log(`${name}  ${Math.round(statSync(target).size / 1024)} KB`);
}

rmSync(profile, { recursive: true, force: true });
