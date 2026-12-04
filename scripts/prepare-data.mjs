/**
 * Makes sure the data files the app imports exist before `dev` / `build`.
 *
 * The real listings and market figures come from the CoStar data kit given to
 * HackPrinceton teams, and the interior frames from Matterport scans. That data is
 * licensed for the event, so it is not in this repository. When a file is missing,
 * this script copies the fictional sample from data/sample/ (same shape, invented
 * values) so the app still runs. With the kit, run `npm run costar`, `npm run scan`
 * and `npm run exteriors` instead and the real files take over.
 */
import { copyFileSync, existsSync } from "node:fs";

const files = ["listings.json", "market.json", "interiors.json", "interiors.lite.json", "exteriors.json"];
let copied = 0;
for (const f of files) {
  const target = new URL(`../data/${f}`, import.meta.url);
  if (!existsSync(target)) {
    copyFileSync(new URL(`../data/sample/${f}`, import.meta.url), target);
    copied++;
  }
}
if (copied) console.log(`Using the fictional sample for ${copied} data file(s) (see data/sample/README.md).`);
