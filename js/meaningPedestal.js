import { COLORS } from "./config.js";

export class MeaningPedestal {
  constructor(id, meaning, x, y, isDecoy = false) {
    this.id = id;
    this.meaning = meaning;
    this.x = x;
    this.y = y;
    this.width = 160;
    this.height = 54;
    this.unlocked = false;
    this.isDecoy = isDecoy;
    this.flashTimer = 0;
  }

  update(dt) {
    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - dt);
    }
  }

  getBounds() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height
    };
  }

  draw(ctx) {
    ctx.save();
    const border = this.unlocked
      ? COLORS.pedestalUnlocked
      : this.flashTimer > 0
      ? COLORS.blocker
      : this.isDecoy
      ? COLORS.pedestalDecoy
      : COLORS.pedestalLocked;

    ctx.fillStyle = this.unlocked ? "rgba(52, 211, 153, 0.16)" : "rgba(30, 41, 59, 0.92)";
    ctx.strokeStyle = border;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(this.x, this.y, this.width, this.height, 10);
    ctx.fill();
    ctx.stroke();

    // Treasure icon or lock icon
    ctx.font = "16px Segoe UI, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(this.unlocked ? "💎" : "🔒", this.x + 10, this.y + 18);

    // Meaning text (wrapped to 2 lines if needed)
    ctx.font = "600 11.5px Segoe UI, sans-serif";
    ctx.fillStyle = this.unlocked ? "#a7f3d0" : "#e2e8f0";
    this.drawWrappedText(ctx, this.meaning, this.x + 34, this.y + 16, this.width - 42, 14);

    ctx.restore();
  }

  drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let lineCount = 0;

    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + " ";
      if (ctx.measureText(testLine).width > maxWidth && i > 0) {
        ctx.fillText(line.trim(), x, y + lineCount * lineHeight);
        line = words[i] + " ";
        lineCount++;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line.trim(), x, y + lineCount * lineHeight);
  }
}
