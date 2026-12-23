export function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

export function getPlayerBounds(player) {
  return {
    x: player.x,
    y: player.y,
    width: player.size,
    height: player.size
  };
}
