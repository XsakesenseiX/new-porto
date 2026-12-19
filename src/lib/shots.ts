import fs from "node:fs";
import path from "node:path";

export type ShotKey = "mazadeco" | "bodyfit" | "penta";

const EXTENSIONS = ["png", "jpg", "jpeg", "webp"] as const;

export function getShotSrc(key: ShotKey): string | null {
  for (const ext of EXTENSIONS) {
    const filePath = path.join(process.cwd(), "public", "shots", `${key}.${ext}`);
    if (fs.existsSync(filePath)) return `/shots/${key}.${ext}`;
  }
  return null;
}

export function getAllShots(): Record<ShotKey, string | null> {
  return {
    mazadeco: getShotSrc("mazadeco"),
    bodyfit: getShotSrc("bodyfit"),
    penta: getShotSrc("penta"),
  };
}
