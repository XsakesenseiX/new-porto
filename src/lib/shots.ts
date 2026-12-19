import fs from "node:fs";
import path from "node:path";

export type ShotKey = "mazadeco" | "bodyfit" | "penta" | "pawcket";

export function getShotSrc(key: ShotKey): string | null {
  const filePath = path.join(process.cwd(), "public", "shots", `${key}.png`);
  if (!fs.existsSync(filePath)) return null;
  return `/shots/${key}.png`;
}

export function getAllShots(): Record<ShotKey, string | null> {
  return {
    mazadeco: getShotSrc("mazadeco"),
    bodyfit: getShotSrc("bodyfit"),
    penta: getShotSrc("penta"),
    pawcket: getShotSrc("pawcket"),
  };
}
