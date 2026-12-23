import { CANVAS_WIDTH, CANVAS_HEIGHT } from "./config.js";
import { InputHandler } from "./input.js";
import { Player } from "./player.js";
import { ParticleSystem } from "./particles.js";
import { buildLevel } from "./levels.js";
import { drawVaultBackground, drawToast } from "./renderer.js";
import { rectsOverlap, getPlayerBounds } from "./collision.js";
import { sound } from "./audio.js";

const HIGH_SCORE_KEY = "vocabulary_vault_highscore";

export class Game {
  constructor(canvas, ui) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.ui = ui;
    this.input = new InputHandler();
    this.particles = new ParticleSystem();

    this.state = "menu"; // menu | playing | levelComplete | gameOver | victory
    this.currentLevel = 1;
    this.maxLevels = 4;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.highScore = Number(localStorage.getItem(HIGH_SCORE_KEY) || 0);

    this.levelData = null;
    this.player = null;
    this.timeLeft = null;
    this.matchesFound = 0;
    this.toast = { text: "", color: "#38bdf8", timer: 0 };
    this.shakeTimer = 0;

    this.lastTime = 0;
    this._loop = this._loop.bind(this);
  }

  start() {
    this.ui.menuHighScore.textContent = `Best Score: ${this.highScore}`;
    this.lastTime = performance.now();
    requestAnimationFrame(this._loop);
  }

  startNewGame() {
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.loadLevel(1);
  }

  loadLevel(levelNum) {
    this.currentLevel = levelNum;
    this.levelData = buildLevel(levelNum);
    this.player = new Player(this.levelData.playerStart.x, this.levelData.playerStart.y);
    this.timeLeft = this.levelData.meta.timeLimit;
    this.matchesFound = 0;
    this.particles = new ParticleSystem();
    this.input.clear();
    this.state = "playing";
    this.hideAllOverlays();
    this.updateHUD();
    this.showToast(`Level ${levelNum}: ${this.levelData.meta.name}`, "#38bdf8");
  }

  hideAllOverlays() {
    this.ui.menuOverlay.classList.add("hidden");
    this.ui.levelCompleteOverlay.classList.add("hidden");
    this.ui.gameOverOverlay.classList.add("hidden");
    this.ui.victoryOverlay.classList.add("hidden");
  }

  showToast(text, color = "#38bdf8") {
    this.toast = { text, color, timer: 2.0 };
  }

  updateHUD() {
    this.ui.hudLevel.textContent = `Level ${this.currentLevel} / ${this.maxLevels}`;
    this.ui.hudMatches.textContent = `Rooms: ${this.matchesFound} / ${this.levelData.totalMatches}`;
    this.ui.hudScore.textContent = `Score: ${this.score}`;
    this.ui.hudStreak.textContent = `Streak: ${this.streak}x`;
    this.ui.hudTimer.textContent =
      this.timeLeft === null ? "Time: ∞" : `Time: ${Math.ceil(this.timeLeft)}s`;
    this.ui.hudTimer.classList.toggle("low-time", this.timeLeft !== null && this.timeLeft <= 15);
  }

  _loop(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    if (this.state === "playing") {
      this.update(dt);
    }
    this.render();
    requestAnimationFrame(this._loop);
  }

  update(dt) {
    if (this.toast.timer > 0) this.toast.timer = Math.max(0, this.toast.timer - dt);
    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);

    if (this.timeLeft !== null) {
      this.timeLeft -= dt;
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.triggerGameOver("Time's Up!", "The vault doors sealed before you matched all words.");
        return;
      }
    }

    this.player.update(dt, this.input);
    if (this.player.carriedOrb && (this.input.isDown("KeyX") || this.input.isDown("Escape"))) {
      this.player.carriedOrb.collected = false;
      this.showToast(`Dropped "${this.player.carriedOrb.word}"`, "#94a3b8");
      this.player.carriedOrb = null;
    }
    this.levelData.orbs.forEach((o) => o.update(dt));
    this.levelData.pedestals.forEach((p) => p.update(dt));
    this.levelData.blockers.forEach((b) => b.update(dt));
    this.particles.update(dt);

    this.handleCollisions();
    this.updateHUD();
  }

  handleCollisions() {
    const pBounds = getPlayerBounds(this.player);

    // 1. Pick up word orb if not carrying one
    if (!this.player.carriedOrb) {
      for (const orb of this.levelData.orbs) {
        if (!orb.collected && !orb.matched && rectsOverlap(pBounds, orb.getBounds())) {
          orb.collected = true;
          this.player.carriedOrb = orb;
          sound.pickup();
          this.particles.burst(orb.x, orb.y, "#a78bfa", 12);
          this.showToast(`Carrying "${orb.word}" — find its meaning!`, "#f5b942");
          break;
        }
      }
    }

    // 2. Deliver carried word orb to a pedestal
    if (this.player.carriedOrb) {
      for (const ped of this.levelData.pedestals) {
        if (!ped.unlocked && rectsOverlap(pBounds, ped.getBounds())) {
          if (ped.id === this.player.carriedOrb.id) {
            // Correct match!
            ped.unlocked = true;
            this.player.carriedOrb.matched = true;
            this.player.carriedOrb = null;
            this.matchesFound++;
            this.streak++;
            this.bestStreak = Math.max(this.bestStreak, this.streak);
            const points = 100 + (this.streak - 1) * 25;
            this.score += points;
            sound.match();
            this.particles.burst(ped.x + ped.width / 2, ped.y + ped.height / 2, "#34d399", 22);
            this.showToast(`Unlocked! +${points} pts (${this.streak}x streak)`, "#34d399");

            if (this.matchesFound >= this.levelData.totalMatches) {
              this.handleLevelComplete();
            }
          } else {
            // Wrong pedestal: drop orb back to its spot and reset streak
            ped.flashTimer = 0.5;
            this.player.carriedOrb.collected = false;
            this.player.carriedOrb = null;
            this.streak = 0;
            sound.wrong();
            this.shakeTimer = 0.25;
            this.showToast("Wrong meaning! Word returned to vault.", "#f87171");
          }
          break;
        }
      }
    }

    // 3. Blocker collision
    if (this.player.invulnTimer <= 0) {
      for (const blocker of this.levelData.blockers) {
        if (rectsOverlap(pBounds, blocker.getBounds())) {
          this.player.invulnTimer = 1.2;
          this.streak = 0;
          this.shakeTimer = 0.35;
          sound.hit();
          this.particles.burst(
            this.player.x + this.player.size / 2,
            this.player.y + this.player.size / 2,
            "#ef4444",
            16
          );
          if (this.player.carriedOrb) {
            this.player.carriedOrb.collected = false;
            this.player.carriedOrb = null;
            this.showToast("Hit a blocker! Word dropped.", "#ef4444");
          } else {
            this.showToast("Hit a blocker! Streak reset.", "#ef4444");
          }
          break;
        }
      }
    }
  }

  handleLevelComplete() {
    sound.levelClear();
    if (this.timeLeft !== null) {
      this.score += Math.ceil(this.timeLeft) * 5;
    }
    this.saveHighScore();

    if (this.currentLevel >= this.maxLevels) {
      this.state = "victory";
      this.ui.victoryStats.textContent = `Final Score: ${this.score} • Best Streak: ${this.bestStreak}x`;
      this.ui.victoryOverlay.classList.remove("hidden");
    } else {
      this.state = "levelComplete";
      this.ui.levelCompleteTitle.textContent = `Level ${this.currentLevel} Complete!`;
      this.ui.levelCompleteDesc.textContent = `Score: ${this.score} — Ready for ${
        this.currentLevel + 1 === 2 ? "moving blockers?" : "the next vault?"
      }`;
      this.ui.levelCompleteOverlay.classList.remove("hidden");
    }
  }

  triggerGameOver(title, desc) {
    this.state = "gameOver";
    this.saveHighScore();
    this.ui.gameOverTitle.textContent = title;
    this.ui.gameOverDesc.textContent = desc;
    this.ui.gameOverOverlay.classList.remove("hidden");
  }

  saveHighScore() {
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem(HIGH_SCORE_KEY, String(this.highScore));
      this.ui.menuHighScore.textContent = `Best Score: ${this.highScore}`;
    }
  }

  render() {
    const ctx = this.ctx;
    ctx.save();

    if (this.shakeTimer > 0) {
      const mag = 5;
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }

    if (this.levelData) {
      drawVaultBackground(ctx, this.levelData.meta);
      this.levelData.pedestals.forEach((p) => p.draw(ctx));
      this.levelData.orbs.forEach((o) => o.draw(ctx));
      this.levelData.blockers.forEach((b) => b.draw(ctx));
      this.player.draw(ctx);
      this.particles.draw(ctx);
      drawToast(ctx, this.toast);
    } else {
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    }

    ctx.restore();
  }
}
