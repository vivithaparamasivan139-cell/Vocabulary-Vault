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
  } else if (levelNumber === 2) {
    // Level 2: Moving blockers + tighter timing
    const orbSpots = [
      { x: 130, y: 120 },
      { x: 130, y: 240 },
      { x: 130, y: 360 },
      { x: 130, y: 480 }
    ];
    const pedSpots = shuffle([
      { x: 660, y: 100 },
      { x: 660, y: 215 },
      { x: 660, y: 330 },
      { x: 660, y: 445 }
    ]);

    pairs.forEach((item, idx) => {
      orbs.push(new WordOrb(idx, item.word, item.meaning, orbSpots[idx].x, orbSpots[idx].y));
      pedestals.push(new MeaningPedestal(idx, item.meaning, pedSpots[idx].x, pedSpots[idx].y));
    });

    blockers.push(new MovingBlocker(330, 90, 26, 84, 0, meta.blockerSpeed, 300, 360, 70, 520));
    blockers.push(new MovingBlocker(520, 400, 26, 84, 0, -meta.blockerSpeed, 500, 560, 70, 520));
  } else if (levelNumber === 3) {
    // Level 3: Decoy pedestals + faster patrol blockers
    const orbSpots = [
      { x: 110, y: 120 },
      { x: 110, y: 240 },
      { x: 110, y: 360 },
      { x: 110, y: 480 }
    ];
    const pedSpots = shuffle([
      { x: 670, y: 80 },
      { x: 670, y: 170 },
      { x: 670, y: 260 },
      { x: 670, y: 350 },
      { x: 670, y: 440 }
    ]);

    pairs.forEach((item, idx) => {
      orbs.push(new WordOrb(idx, item.word, item.meaning, orbSpots[idx].x, orbSpots[idx].y));
      pedestals.push(new MeaningPedestal(idx, item.meaning, pedSpots[idx].x, pedSpots[idx].y));
    });

    // Add 1 decoy pedestal
    pedestals.push(new MeaningPedestal(-1, DECOY_MEANINGS[0], pedSpots[4].x, pedSpots[4].y, true));

    blockers.push(new MovingBlocker(300, 100, 28, 78, 0, meta.blockerSpeed, 280, 340, 65, 535));
    blockers.push(new MovingBlocker(450, 420, 28, 78, 0, -meta.blockerSpeed, 430, 490, 65, 535));
    blockers.push(new MovingBlocker(240, 280, 78, 26, meta.blockerSpeed * 0.85, 0, 200, 600, 260, 320));
  } else if (levelNumber === 4) {
    // Level 4: Grand Master Vault — 5 words, 2 decoys, cross-patrol blockers
    const orbSpots = [
      { x: 105, y: 100 },
      { x: 105, y: 195 },
      { x: 105, y: 290 },
      { x: 105, y: 385 },
      { x: 105, y: 480 }
    ];
    const pedSpots = shuffle([
      { x: 675, y: 68 },
      { x: 675, y: 145 },
      { x: 675, y: 222 },
      { x: 675, y: 299 },
      { x: 675, y: 376 },
      { x: 675, y: 453 },
      { x: 500, y: 68 }
    ]);

    pairs.forEach((item, idx) => {
      orbs.push(new WordOrb(idx, item.word, item.meaning, orbSpots[idx].x, orbSpots[idx].y));
      pedestals.push(new MeaningPedestal(idx, item.meaning, pedSpots[idx].x, pedSpots[idx].y));
    });

    pedestals.push(new MeaningPedestal(-1, DECOY_MEANINGS[1], pedSpots[5].x, pedSpots[5].y, true));
    pedestals.push(new MeaningPedestal(-2, DECOY_MEANINGS[2], pedSpots[6].x, pedSpots[6].y, true));

    blockers.push(new MovingBlocker(280, 90, 28, 80, 0, meta.blockerSpeed, 260, 320, 65, 535));
    blockers.push(new MovingBlocker(420, 420, 28, 80, 0, -meta.blockerSpeed, 400, 460, 65, 535));
    blockers.push(new MovingBlocker(560, 180, 28, 80, 0, meta.blockerSpeed * 0.9, 540, 600, 140, 535));
    blockers.push(new MovingBlocker(220, 300, 82, 26, meta.blockerSpeed * 0.95, 0, 190, 620, 280, 340));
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
