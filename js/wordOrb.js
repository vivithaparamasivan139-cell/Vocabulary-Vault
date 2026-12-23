import { COLORS } from "./config.js";

export class WordOrb {
  constructor(id, word, meaning, x, y) {
    this.id = id;
    this.word = word;
    this.meaning = meaning;
    this.x = x;
    this.y = y;
    this.radius = 18;
    this.collected = false;
    this.matched = false;
    this.phase = Math.random() * Math.PI * 2;
  }

  update(dt) {
    this.phase += dt * 3;
  }

  getBounds() {
    return {
      x: this.x - this.radius,
      y: this.y - this.radius,
      width: this.radius * 2,
      height: this.radius * 2
    };
  }

  draw(ctx) {
    if (this.collected || this.matched) return;

    const bobY = this.y + Math.sin(this.phase) * 4;

    ctx.save();
    // Outer glow
    ctx.beginPath();
    ctx.arc(this.x, bobY, this.radius + 7, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.orbGlow;
    ctx.fill();

    // Core orb
    ctx.beginPath();
    ctx.arc(this.x, bobY, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.orb;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ddd6fe";
    ctx.stroke();

    // Word label
    ctx.font = "bold 12px Segoe UI, sans-serif";
    const labelW = ctx.measureText(this.word).width + 14;
    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    ctx.beginPath();
    ctx.roundRect(this.x - labelW / 2, bobY + this.radius + 6, labelW, 20, 6);
    ctx.fill();

    ctx.fillStyle = "#f8fafc";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.word, this.x, bobY + this.radius + 16);
    ctx.restore();
  }
}
