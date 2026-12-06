/* comment airr resistance */
function simulateProjectile(v0, angleDeg, g) {
  const rad = angleDeg * Math.PI / 180;
  const vx = v0 * Math.cos(rad);
  const vy = v0 * Math.sin(rad);
  const flightTime = 2 * vy / g;
  const range = vx * flightTime;
  const maxHeight = (vy * vy) / (2 * g);
  const points = [];
  for (let t = 0; t <= flightTime; t += flightTime / 100) {
    points.push([vx * t, vy * t - 0.5 * g * t * t]);
  }
  return { range, maxHeight, flightTime, points };
}

function simulate() {
  const v0 = +document.getElementById('v').value;
  const angle = +document.getElementById('a').value;
  const g = +document.getElementById('g').value;
  const r = simulateProjectile(v0, angle, g);

  const ctx = document.getElementById('c').getContext('2d');
  ctx.clearRect(0, 0, 600, 300);
  const sx = 580 / r.range, sy = 280 / r.maxHeight;
  const scale = Math.min(sx, sy);
  ctx.beginPath();
  r.points.forEach(([x, y], i) => {
    const px = 10 + x * scale;
    const py = 290 - y * scale;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  });
  ctx.stroke();

  document.getElementById('out').textContent =
    `Range: ${r.range.toFixed(2)} m\nMax height: ${r.maxHeight.toFixed(2)} m\nFlight time: ${r.flightTime.toFixed(2)} s`;
}

if (typeof module !== 'undefined') module.exports = { simulateProjectile };
