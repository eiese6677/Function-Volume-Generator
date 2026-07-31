// =====================================
// Function Volume Generator
// =====================================

// Canvas

const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 900;
canvas.height = 400;

// UI

const expressionInput = document.getElementById("expression");

const applyBtn = document.getElementById("applyBtn");

const timeText = document.getElementById("time");

const volumeText = document.getElementById("volume");

const functionText = document.getElementById("currentFunction");

const volumeFill = document.getElementById("volumeFill");

const audio = document.getElementById("audio");

const audioFile = document.getElementById("audioFile");

// State

let expression = "sin(x)*50+50";

let startTime = performance.now();

let playing = false;

// =====================================
// Function Evaluate
// =====================================

function calculateVolume(x) {
  try {
    let result = math.evaluate(expression, {
      x: x,
    });

    if (typeof result !== "number" || isNaN(result)) {
      return 0;
    }

    // 0~100 제한

    return Math.max(0, Math.min(100, result));
  } catch (error) {
    return 0;
  }
}

// =====================================
// Graph
// =====================================

function drawGraph() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawGrid();

  ctx.beginPath();

  ctx.lineWidth = 3;

  ctx.strokeStyle = "#58a6ff";

  for (let px = 0; px < canvas.width; px++) {
    // 화면 x -> 시간

    let x = px / 40;

    let y = calculateVolume(x);

    // 그래프 y 좌표

    let py = canvas.height - (y / 100) * canvas.height;

    if (px === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }

  ctx.stroke();
}

// =====================================
// Grid
// =====================================

function drawGrid() {
  ctx.strokeStyle = "#30363d";

  ctx.lineWidth = 1;

  // 가로선

  for (let y = 0; y <= 100; y += 20) {
    let py = canvas.height - (y / 100) * canvas.height;

    ctx.beginPath();

    ctx.moveTo(0, py);

    ctx.lineTo(canvas.width, py);

    ctx.stroke();
  }

  // 세로선

  for (let x = 0; x <= 20; x++) {
    let px = x * 40;

    ctx.beginPath();

    ctx.moveTo(px, 0);

    ctx.lineTo(px, canvas.height);

    ctx.stroke();
  }
}

// =====================================
// Update
// =====================================

function update() {
  let now = performance.now();

  let time = (now - startTime) / 1000;

  let volume = calculateVolume(time);

  timeText.textContent = time.toFixed(2);

  volumeText.textContent = volume.toFixed(1) + "%";

  volumeFill.style.width = volume + "%";

  if (audio.src) {
    audio.volume = volume / 100;
  }

  drawGraph();

  requestAnimationFrame(update);
}

update();

// =====================================
// Apply Function
// =====================================

applyBtn.addEventListener("click", () => {
  expression = expressionInput.value;

  functionText.textContent = expression;

  startTime = performance.now();
});

// =====================================
// Presets
// =====================================

document.querySelectorAll(".preset").forEach((button) => {
  button.addEventListener("click", () => {
    expression = button.dataset.value;

    expressionInput.value = expression;

    functionText.textContent = expression;

    startTime = performance.now();
  });
});

// =====================================
// Audio Upload
// =====================================

audioFile.addEventListener("change", (e) => {
  const file = e.target.files[0];

  if (!file) return;

  audio.src = URL.createObjectURL(file);

  audio.play();
});
