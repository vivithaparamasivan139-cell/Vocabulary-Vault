import { Game } from "./game.js";
import { sound } from "./audio.js";

const canvas = document.getElementById("gameCanvas");

const ui = {
  hudLevel: document.getElementById("hudLevel"),
  hudMatches: document.getElementById("hudMatches"),
  hudScore: document.getElementById("hudScore"),
  hudStreak: document.getElementById("hudStreak"),
  hudTimer: document.getElementById("hudTimer"),
  btnMute: document.getElementById("btnMute"),
  btnRestart: document.getElementById("btnRestart"),
  menuOverlay: document.getElementById("menuOverlay"),
  menuHighScore: document.getElementById("menuHighScore"),
  btnStart: document.getElementById("btnStart"),
  levelCompleteOverlay: document.getElementById("levelCompleteOverlay"),
  levelCompleteTitle: document.getElementById("levelCompleteTitle"),
  levelCompleteDesc: document.getElementById("levelCompleteDesc"),
  btnNextLevel: document.getElementById("btnNextLevel"),
  gameOverOverlay: document.getElementById("gameOverOverlay"),
  gameOverTitle: document.getElementById("gameOverTitle"),
  gameOverDesc: document.getElementById("gameOverDesc"),
  btnRetry: document.getElementById("btnRetry"),
  victoryOverlay: document.getElementById("victoryOverlay"),
  victoryStats: document.getElementById("victoryStats"),
  btnPlayAgain: document.getElementById("btnPlayAgain")
};

const game = new Game(canvas, ui);

ui.btnStart.addEventListener("click", () => game.startNewGame());
ui.btnNextLevel.addEventListener("click", () => game.loadLevel(game.currentLevel + 1));
ui.btnRetry.addEventListener("click", () => game.loadLevel(game.currentLevel));
ui.btnPlayAgain.addEventListener("click", () => game.startNewGame());

ui.btnRestart.addEventListener("click", () => {
  if (game.state !== "menu") {
    game.loadLevel(game.currentLevel);
  }
});

ui.btnMute.addEventListener("click", () => {
  sound.muted = !sound.muted;
  ui.btnMute.textContent = sound.muted ? "🔇" : "🔊";
});

game.start();

window.addEventListener("keydown", (e) => {
  if (e.code !== "Enter" && e.code !== "Space") return;
  if (game.state === "menu") game.startNewGame();
  else if (game.state === "levelComplete") game.loadLevel(game.currentLevel + 1);
  else if (game.state === "gameOver") game.loadLevel(game.currentLevel);
  else if (game.state === "victory") game.startNewGame();
});

document.querySelectorAll(".level-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lvl = Number(btn.dataset.level);
    game.score = 0;
    game.streak = 0;
    game.bestStreak = 0;
    game.loadLevel(lvl);
  });
});
