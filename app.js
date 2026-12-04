
const aInput = document.getElementById('a');
const bInput = document.getElementById('b');
const result = document.getElementById('result');

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

document.getElementById('operations').onclick = (e) => {
  const op = e.target.dataset.op;

  if (!op) return;

  if (aInput.value.trim() === '' || bInput.value.trim() === '') {
    result.textContent = 'Please enter both numbers.';
    return;
  }

  const a = Number(aInput.value);
  const b = Number(bInput.value);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    result.textContent = 'Please enter valid numbers.';
    return;
  }

  if (op === '/' && b === 0) {
    result.textContent = 'Cannot divide by zero.';
    return;
  }

  let answer;

  switch (op) {
    case '+':
      answer = add(a, b);
      break;
    case '-':
      answer = subtract(a, b);
      break;
    case '*':
      answer = multiply(a, b);
      break;
    case '/':
      answer = divide(a, b);
      break;
  }

  result.textContent = `Result: ${answer}`;
};
