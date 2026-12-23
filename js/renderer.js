import { CANVAS_WIDTH, CANVAS_HEIGHT, COLORS } from "./config.js";

export function drawVaultBackground(ctx, levelMeta) {
  ctx.fillStyle = COLORS.floor;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle tile grid
  ctx.strokeStyle = COLORS.grid;
  ctx.lineWidth = 1;
  const step = 40;
  for (let x = 0; x <= CANVAS_WIDTH; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y <= CANVAS_HEIGHT; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_WIDTH, y);
    ctx.stroke();
  }

  // Vault border walls
  ctx.strokeStyle = COLORS.wall;
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, CANVAS_WIDTH - 12, CANVAS_HEIGHT - 12);

  // Top level banner
  ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
  ctx.fillRect(12, 12, CANVAS_WIDTH - 24, 34);
  ctx.font = "bold 14px Segoe UI, sans-serif";
  ctx.fillStyle = "#f5b942";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(levelMeta.name.toUpperCase(), 24, 29);

  ctx.font = "13px Segoe UI, sans-serif";
  ctx.fillStyle = "#94a3b8";
  ctx.textAlign = "right";
  ctx.fillText(levelMeta.subtitle, CANVAS_WIDTH - 24, 29);
}

export function drawToast(ctx, toast) {
  if (!toast || toast.timer <= 0) return;

  ctx.save();
  ctx.globalAlpha = Math.min(1, toast.timer * 2);
  ctx.font = "bold 14px Segoe UI, sans-serif";
  const w = ctx.measureText(toast.text).width + 28;
  const x = (CANVAS_WIDTH - w) / 2;
  const y = CANVAS_HEIGHT - 54;

  ctx.fillStyle = "rgba(15, 23, 42, 0.94)";
  ctx.strokeStyle = toast.color || "#38bdf8";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 32, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = toast.color || "#f8fafc";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(toast.text, CANVAS_WIDTH / 2, y + 16);
  ctx.restore();
}
