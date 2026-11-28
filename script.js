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
  if (state.mode !== 'draw') return;

  lastClicked = { x: event.offsetX, y: event.offsetY };
  ctx.strokeStyle = state.color;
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
