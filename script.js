const screen = document.getElementById("screen");
const historyList = document.getElementById("history");
let memory = 0;
let history = [];

function insert(value) {
  screen.value += value;
}

function clearScreen() {
  screen.value = "";
}

function backspace() {
  screen.value = screen.value.slice(0, -1);
}

function calculate() {
  try {
    const expression = screen.value;
    const result = eval(expression);
    screen.value = result;

    addToHistory(expression, result);
  } catch {
    screen.value = "Error";
  }
}

function sqrt() {
  screen.value = Math.sqrt(eval(screen.value));
}

function power(exp) {
  screen.value = Math.pow(eval(screen.value), exp);
}

function factorial() {
  let n = eval(screen.value);
  if (n < 0) return screen.value = "Error";
  let fact = 1;
  for (let i = 1; i <= n; i++) fact *= i;
  screen.value = fact;
}

function random() {
  screen.value = Math.random();
}

// Memory functions
function memoryClear() { memory = 0; }
function memoryRecall() { screen.value += memory; }
function memoryAdd() { memory += eval(screen.value || 0); }
function memorySubtract() { memory -= eval(screen.value || 0); }

// History
function addToHistory(expr, result) {
  history.unshift(`${expr} = ${result}`);
  if (history.length > 10) history.pop();
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = "";
  history.forEach(item => {
    let li = document.createElement("li");
    li.textContent = item;
    historyList.appendChild(li);
  });
}

// Keyboard Support
document.addEventListener("keydown", (e) => {
  if ((e.key >= "0" && e.key <= "9") || ["+", "-", "*", "/", ".", "(", ")"].includes(e.key)) {
    screen.value += e.key;
  }
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") backspace();
  if (e.key === "Escape") clearScreen();
});
