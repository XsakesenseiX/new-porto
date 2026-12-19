export type ShotKey = "mazadeco" | "bodyfit" | "penta";

const SHOTS: Record<ShotKey, string> = {
  mazadeco: "/shots/mazadeco.jpg",
  bodyfit: "/shots/bodyfit.jpg",
  penta: "/shots/penta.jpg",
};

export function getShotSrc(key: ShotKey): string {
  return SHOTS[key];
}

export function getAllShots(): Record<ShotKey, string> {
  return SHOTS;
}
