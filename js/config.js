export const CANVAS_WIDTH = 900;
export const CANVAS_HEIGHT = 580;

export const COLORS = {
  floor: "#0f172a",
  grid: "#1e293b",
  wall: "#334155",
  player: "#38bdf8",
  playerCarry: "#f5b942",
  orb: "#a78bfa",
  orbGlow: "rgba(167, 139, 250, 0.35)",
  pedestalLocked: "#475569",
  pedestalUnlocked: "#34d399",
  pedestalDecoy: "#64748b",
  blocker: "#ef4444",
  treasureGold: "#fbbf24"
};

export const LEVEL_META = {
  1: {
    name: "Training Vault",
    subtitle: "No time pressure — match words to open treasure rooms",
    timeLimit: null,
    blockerSpeed: 0
  },
  2: {
    name: "Sentinel Corridor",
    subtitle: "Avoid moving blockers and beat the clock!",
    timeLimit: 75,
    blockerSpeed: 145
  },
  3: {
    name: "Hall of Illusions",
    subtitle: "Watch out for decoy pedestals and faster patrols",
    timeLimit: 80,
    blockerSpeed: 190
  },
  4: {
    name: "Grand Master Vault",
    subtitle: "5 words, tight timer, and cross-patrol guardians",
    timeLimit: 85,
    blockerSpeed: 225
  }
};
