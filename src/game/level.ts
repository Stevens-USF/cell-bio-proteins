export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface EnemySpec extends Rect {
  minX: number;
  maxX: number;
  speed: number;
}

export type AminoCategory = "nonpolar" | "polar" | "acidic" | "basic";

export interface CollectibleSpec {
  x: number;
  y: number;
  code: string;
  category: AminoCategory;
}

export interface GateSpec extends Rect {
  id: string;
}

export const CANVAS_WIDTH = 900;
export const CANVAS_HEIGHT = 480;
export const WORLD_WIDTH = 3500;
export const GROUND_Y = 440;

export const GRAVITY = 0.62;
export const MOVE_SPEED = 4.2;
export const JUMP_VELOCITY = -12.6;
export const MAX_FALL_SPEED = 15;
export const PLAYER_W = 26;
export const PLAYER_H = 30;

export const START_POS: [number, number] = [60, 380];

// Solid platforms the player (and enemies) stand on / collide with.
export const PLATFORMS: Rect[] = [
  { x: 0, y: GROUND_Y, w: 480, h: 80 },
  { x: 560, y: GROUND_Y, w: 340, h: 80 },
  { x: 700, y: 340, w: 120, h: 20 },
  { x: 980, y: GROUND_Y, w: 520, h: 80 },
  { x: 1520, y: GROUND_Y, w: 480, h: 80 },
  { x: 1650, y: 330, w: 110, h: 20 },
  { x: 2080, y: GROUND_Y, w: 420, h: 80 },
  { x: 2200, y: 330, w: 110, h: 20 },
  { x: 2520, y: GROUND_Y, w: 480, h: 80 },
  { x: 3080, y: GROUND_Y, w: 420, h: 80 },
];

// Hazard strips — touching one costs a life (spikes = denaturing conditions).
export const SPIKES: Rect[] = [
  { x: 650, y: 410, w: 80, h: 30 },
  { x: 2150, y: 410, w: 80, h: 30 },
];

// Patrolling misfolded-protein enemies — stomp from above to defeat.
export const ENEMIES: EnemySpec[] = [
  { x: 1150, y: 408, w: 32, h: 32, minX: 1050, maxX: 1450, speed: 1.6 },
  { x: 2600, y: 408, w: 32, h: 32, minX: 2570, maxX: 2950, speed: 1.9 },
];

// Locked knowledge gates — block the path until a question is answered correctly.
export const GATES: GateSpec[] = [
  { id: "gate1", x: 1500, y: 250, w: 24, h: 190 },
  { id: "gate2", x: 2500, y: 250, w: 24, h: 190 },
  { id: "gate3", x: 3060, y: 250, w: 24, h: 190 },
];

// Amino-acid collectibles, color-coded by side-chain category.
export const COLLECTIBLES: CollectibleSpec[] = [
  { code: "G", category: "nonpolar", x: 250, y: 410 },
  { code: "A", category: "nonpolar", x: 600, y: 410 },
  { code: "V", category: "nonpolar", x: 750, y: 310 },
  { code: "L", category: "nonpolar", x: 1150, y: 410 },
  { code: "S", category: "polar", x: 1350, y: 410 },
  { code: "T", category: "polar", x: 1695, y: 300 },
  { code: "Q", category: "polar", x: 1850, y: 410 },
  { code: "D", category: "acidic", x: 2245, y: 300 },
  { code: "E", category: "acidic", x: 2350, y: 410 },
  { code: "K", category: "basic", x: 2700, y: 410 },
  { code: "R", category: "basic", x: 2850, y: 410 },
  { code: "H", category: "basic", x: 3250, y: 410 },
];

export const FINISH: Rect = { x: 3400, y: 280, w: 40, h: 160 };

export const CATEGORY_COLOR: Record<AminoCategory, string> = {
  nonpolar: "#94a3b8",
  polar: "#34d399",
  acidic: "#f87171",
  basic: "#60a5fa",
};
