const canvas = document.getElementById('space-bg');
const ctx = canvas.getContext('2d');
let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function createStars(count) {
  stars = [];
  for(let i=0; i<count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.3 + 0.6,
      dx: Math.random() * 0.08 - 0.04, // gentle horizontal drift
      dy: Math.random() * 0.18 + 0.02 // gentle vertical drift
    });
  }
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.globalAlpha = 0.65;
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, 2 * Math.PI);
    ctx.fillStyle = "#fff8";
    ctx.shadowColor = "#66fcfaa8";
    ctx.shadowBlur = 8;
    ctx.fill();
  });
  ctx.restore();
}

function updateStars() {
  stars.forEach(star => {
    star.x += star.dx;
    star.y += star.dy;
    if(star.y > canvas.height) {
      star.x = Math.random() * canvas.width;
      star.y = 0;
    }
    if(star.x < 0) star.x = canvas.width;
    if(star.x > canvas.width) star.x = 0;
  });
}

function animate() {
  drawStars();
  updateStars();
  requestAnimationFrame(animate);
}

createStars(120);
animate();

window.addEventListener('resize', () => {
  resizeCanvas();
  createStars(120);
});
