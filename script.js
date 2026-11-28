const canvas = document.getElementById('canvas');
const draw = document.getElementById('draw-btn');
const erase = document.getElementById('erase-btn');
const stamp = document.getElementById('stamp-btn');
const undo = document.getElementById('undo-btn');
const clean = document.getElementById('clean-btn');
const slider = document.getElementById('size-slider');
const value = document.getElementById('size-value');
const colorInput = document.getElementById('color-picker');

const ctx = canvas.getContext('2d');

const state = {
  mode: 'draw',
  isDrawing: false,
  color: colorInput.value,
  size: Number(slider.value),
};

let lastClicked = null;
ctx.lineCap = 'round';
ctx.lineJoin = 'round'
ctx.strokeStyle = state.color
ctx.lineWidth = state.size

function drawLine(from, to) {
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
}

canvas.addEventListener('mousedown', event => {
  if (state.mode === 'stamp') {
    const cx = event.offsetX;
    const cy = event.offsetY;
    drawStar(cx, cy, state.size * 3);
    return;
  }

  if (state.mode !== 'draw' && state.mode !== 'erase') return;

  ctx.strokeStyle = state.mode === 'erase' ? '#ffffff' : state.color;
  lastClicked = { x: event.offsetX, y: event.offsetY };
  ctx.lineWidth = state.size;
  ctx.beginPath();
});

canvas.addEventListener('mousemove', event => {
  if (!lastClicked) return;

  const curClicked = { x: event.offsetX, y: event.offsetY };
  drawLine(lastClicked, curClicked);
  lastClicked = curClicked;
});

canvas.addEventListener('mouseup', () => {
  lastClicked = null;
});

canvas.addEventListener('mouseleave', () => {
  lastClicked = null;
});

slider.addEventListener('input', () => {
    state.size = Number(slider.value);
    value.textContent = state.size;
    ctx.lineWidth = state.size;
})
colorInput.addEventListener('input', () => {
    state.color = colorInput.value;
    ctx.strokeStyle = state.color;
})

function setMode(mode) {
    state.mode = mode;
    draw.classList.remove('active');
    erase.classList.remove('active');
    stamp.classList.remove('active');
    draw.classList.toggle('active', mode === 'draw');
    erase.classList.toggle('active', mode === 'erase');
    stamp.classList.toggle('active', mode === 'stamp');
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function drawStar(cx, cy, outerRadius) {
  const innerRadius = outerRadius / 2;

  ctx.beginPath();

  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;

    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }

  ctx.closePath();
  ctx.fillStyle = state.color;
  ctx.fill();
}


draw.addEventListener('click', () => setMode('draw'));
erase.addEventListener('click', () => setMode('erase'));
stamp.addEventListener('click', () => setMode('stamp'));

clean.addEventListener('click', () => clearCanvas());