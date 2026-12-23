import { VOCAB_BY_LEVEL, DECOY_MEANINGS } from "./vocabData.js";
import { LEVEL_META } from "./config.js";
import { WordOrb } from "./wordOrb.js";
import { MeaningPedestal } from "./meaningPedestal.js";
import { MovingBlocker } from "./blocker.js";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildLevel(levelNumber) {
  const pairs = VOCAB_BY_LEVEL[levelNumber];
  const meta = LEVEL_META[levelNumber];
  const orbs = [];
  const pedestals = [];
  const blockers = [];

  if (levelNumber === 1) {
    // Level 1: Single-screen training layout, no time pressure, no blockers
    const orbSpots = [
      { x: 160, y: 150 },
      { x: 160, y: 290 },
      { x: 160, y: 430 }
    ];
    const pedSpots = shuffle([
      { x: 640, y: 120 },
      { x: 640, y: 260 },
      { x: 640, y: 400 }
    ]);

    pairs.forEach((item, idx) => {
      orbs.push(new WordOrb(idx, item.word, item.meaning, orbSpots[idx].x, orbSpots[idx].y));
      pedestals.push(new MeaningPedestal(idx, item.meaning, pedSpots[idx].x, pedSpots[idx].y));
    });
  }

  return {
    levelNumber,
    meta,
    playerStart: { x: 435, y: 275 },
    orbs,
    pedestals,
    blockers,
    totalMatches: pairs.length
  };
}
