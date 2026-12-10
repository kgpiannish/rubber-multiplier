const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let pieces = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function launchConfetti() {
  const colors = ["#ff5252", "#ffd600", "#69f0ae", "#40c4ff", "#e040fb", "#ffffff"];
  for (let i = 0; i < 200; i++) {
    pieces.push({
      x: canvas.width / 2,
      y: canvas.height * 0.6,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 18 - 6,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      spin: Math.random() * 360
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces.forEach(p => {
    p.vy += 0.4;
    p.x += p.vx;
    p.y += p.vy;
    p.spin += 10;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.spin * Math.PI / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  });
  pieces = pieces.filter(p => p.y < canvas.height + 20);
  requestAnimationFrame(draw);
}
draw();

document.getElementById("go").addEventListener("click", () => {
  const a = document.getElementById("a").value;
  const b = document.getElementById("b").value;
  const answer = multiply(a, b);
  const result = document.getElementById("result");
  if (answer === null) {
    result.textContent = "Please enter two valid numbers";
    return;
  }
  result.textContent = Number(a) + " \u00d7 " + Number(b) + " = " + answer.toLocaleString(undefined, { maximumFractionDigits: 12 });
  launchConfetti();
});

// Press Enter in either circle to multiply
["a", "b"].forEach(id => {
  document.getElementById(id).addEventListener("keydown", e => {
    if (e.key === "Enter") document.getElementById("go").click();
  });
});
