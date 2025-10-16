const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const car = {
  width: 50,
  height: 100,
  x: canvas.width / 2 - 25,
  y: canvas.height - 120,
  speed: 5
};

const keys = {
  ArrowUp: false,
  ArrowDown: false,
  ArrowLeft: false,
  ArrowRight: false
};

function drawCar() {
  ctx.fillStyle = '#FF0000';
  ctx.beginPath();
  // Car body
  ctx.fillRect(car.x, car.y, car.width, car.height);
  
  // Windows
  ctx.fillStyle = '#00FFFF';
  ctx.fillRect(car.x + 10, car.y + 20, 30, 30);
  ctx.fillRect(car.x + 10, car.y + 60, 30, 20);

  // Wheels
  ctx.fillStyle = '#000';
  ctx.fillRect(car.x - 10, car.y + 10, 10, 30);
  ctx.fillRect(car.x + car.width, car.y + 10, 10, 30);
  ctx.fillRect(car.x - 10, car.y + 60, 10, 30);
  ctx.fillRect(car.x + car.width, car.y + 60, 10, 30);
}

function update() {
  if (keys.ArrowUp) {
    car.y -= car.speed;
  }
  if (keys.ArrowDown) {
    car.y += car.speed;
  }
  if (keys.ArrowLeft) {
    car.x -= car.speed;
  }
  if (keys.ArrowRight) {
    car.x += car.speed;
  }

  // Boundaries
  if (car.x < 0) car.x = 0;
  if (car.x + car.width > canvas.width) car.x = canvas.width - car.width;
  if (car.y < 0) car.y = 0;
  if (car.y + car.height > canvas.height) car.y = canvas.height - car.height;
}

function clear() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function gameLoop() {
  clear();
  update();
  drawCar();
  requestAnimationFrame(gameLoop);
}

window.addEventListener('keydown', e => {
  if (e.key in keys) {
    keys[e.key] = true;
    e.preventDefault();
  }
});

window.addEventListener('keyup', e => {
  if (e.key in keys) {
    keys[e.key] = false;
    e.preventDefault();
  }
});

requestAnimationFrame(gameLoop);
