const display = document.getElementById('display');
const historyBox = document.getElementById('history');
let historyList = [];

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    const result = eval(display.value);
    historyList.push(`${display.value} = ${result}`);
    display.value = result;
  } catch {
    display.value = 'Error';
  }
}

function showHistory() {
  historyBox.innerHTML = historyList.length
    ? historyList.map(item => `<div>${item}</div>`).join('')
    : 'No history yet.';
}

// Keyboard support (optional)
document.addEventListener('keydown', function (event) {
  const key = event.key;
  if (!isNaN(key) || "+-*/.%".includes(key)) {
    append(key);
  } else if (key === 'Enter') {
    calculate();
  } else if (key === 'Backspace') {
    backspace();
  } else if (key === 'Escape') {
    clearDisplay();
  }
});
