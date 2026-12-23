import { CANVAS_WIDTH, CANVAS_HEIGHT, COLORS } from "./config.js";

export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 30;
    this.speed = 260;
    this.carriedOrb = null;
    this.invulnTimer = 0;
  }

  update(dt, input) {
    if (this.invulnTimer > 0) {
      this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    }

    let dx = 0;
    let dy = 0;
    if (input.isDown("ArrowLeft") || input.isDown("KeyA")) dx -= 1;
    if (input.isDown("ArrowRight") || input.isDown("KeyD")) dx += 1;
    if (input.isDown("ArrowUp") || input.isDown("KeyW")) dy -= 1;
    if (input.isDown("ArrowDown") || input.isDown("KeyS")) dy += 1;

    if (dx !== 0 && dy !== 0) {
      const inv = 1 / Math.SQRT2;
      dx *= inv;
      dy *= inv;
    }

    this.x += dx * this.speed * dt;
    this.y += dy * this.speed * dt;

    const pad = 24;
    this.x = Math.max(pad, Math.min(CANVAS_WIDTH - pad - this.size, this.x));
    this.y = Math.max(pad + 36, Math.min(CANVAS_HEIGHT - pad - this.size, this.y));
  }

  draw(ctx) {
    ctx.save();
    if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 12) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }

    const cx = this.x + this.size / 2;
    const cy = this.y + this.size / 2;

    // Glow
    ctx.beginPath();
    ctx.arc(cx, cy, this.size * 0.72, 0, Math.PI * 2);
    ctx.fillStyle = this.carriedOrb ? "rgba(245, 185, 66, 0.2)" : "rgba(56, 189, 248, 0.18)";
    ctx.fill();

    // Body
    ctx.fillStyle = this.carriedOrb ? COLORS.playerCarry : COLORS.player;
    ctx.beginPath();
    ctx.roundRect(this.x, this.y, this.size, this.size, 8);
    ctx.fill();

    // Eyes
    ctx.fillStyle = "#0b0f19";
    ctx.fillRect(this.x + 7, this.y + 9, 5, 6);
    ctx.fillRect(this.x + 18, this.y + 9, 5, 6);

    // Carried word badge
    if (this.carriedOrb) {
      ctx.font = "bold 12px Segoe UI, sans-serif";
      const label = this.carriedOrb.word;
      const w = ctx.measureText(label).width + 14;
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = COLORS.playerCarry;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(cx - w / 2, this.y - 26, w, 20, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#fef08a";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, cx, this.y - 16);
    }

    ctx.restore();
  }
}
