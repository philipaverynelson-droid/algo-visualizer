export interface City {
  id: string;
  x: number;
  y: number;
}

export const cities: City[] = [
  { id: "A", x: 260, y: 50 },
  { id: "B", x: 460, y: 180 },
  { id: "C", x: 380, y: 390 },
  { id: "D", x: 140, y: 390 },
  { id: "E", x: 60, y: 180 },
];

export function distance(a: string, b: string): number {
  const ca = cities.find((c) => c.id === a)!;
  const cb = cities.find((c) => c.id === b)!;
  return Math.round(Math.hypot(ca.x - cb.x, ca.y - cb.y));
}

export const START_CITY = "A";
