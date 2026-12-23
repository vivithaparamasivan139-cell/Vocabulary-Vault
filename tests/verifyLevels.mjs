import assert from "node:assert/strict";
import { buildLevel } from "../js/levels.js";
import { VOCAB_BY_LEVEL } from "../js/vocabData.js";

for (let lvl = 1; lvl <= 4; lvl++) {
  const data = buildLevel(lvl);
  assert.equal(data.levelNumber, lvl);
  assert.equal(data.orbs.length, VOCAB_BY_LEVEL[lvl].length);
  assert.ok(data.pedestals.length >= data.orbs.length);

  if (lvl === 1) {
    assert.equal(data.meta.timeLimit, null, "Level 1 should have no time pressure");
    assert.equal(data.blockers.length, 0, "Level 1 should have no blockers");
  } else {
    assert.ok(data.meta.timeLimit > 0, `Level ${lvl} should have a timer`);
    assert.ok(data.blockers.length > 0, `Level ${lvl} should have moving blockers`);
  }
}

console.log("All 4 Vocabulary Vault levels verified successfully.");
