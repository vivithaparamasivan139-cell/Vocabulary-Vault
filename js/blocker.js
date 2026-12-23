import { COLORS } from "./config.js";

export class MovingBlocker {
  constructor(x, y, width, height, vx, vy, minX, maxX, minY, maxY) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.vx = vx;
    this.vy = vy;
    this.minX = minX;
    this.maxX = maxX;
    this.minY = minY;
    this.maxY = maxY;
  }

  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    if (this.x <= this.minX) {
      this.x = this.minX;
      this.vx = Math.abs(this.vx);
    } else if (this.x + this.width >= this.maxX) {
      this.x = this.maxX - this.width;
      this.vx = -Math.abs(this.vx);
    }

    if (this.y <= this.minY) {
      this.y = this.minY;
      this.vy = Math.abs(this.vy);
    } else if (this.y + this.height >= this.maxY) {
      this.y = this.maxY - this.height;
      this.vy = -Math.abs(this.vy);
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
    ctx.fillStyle = "rgba(239, 68, 68, 0.22)";
    ctx.beginPath();
    ctx.roundRect(this.x - 4, this.y - 4, this.width + 8, this.height + 8, 10);
    ctx.fill();

    ctx.fillStyle = COLORS.blocker;
    ctx.beginPath();
    ctx.roundRect(this.x, this.y, this.width, this.height, 8);
    ctx.fill();

    // Hazard stripe
    ctx.strokeStyle = "#fecaca";
    ctx.lineWidth = 2;
    ctx.strokeRect(this.x + 4, this.y + 4, this.width - 8, this.height - 8);
    ctx.restore();
  }
}
