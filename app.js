
const result = document.getElementById('result');

function calculate() {
    const a = document.getElementById('a').value;
    const b = document.getElementById('b').value;

    if (a.trim() === '' || b.trim() === '') {
        result.textContent = 'Please enter both numbers';
        return null;
    }

    const num1 = Number(a);
    const num2 = Number(b);

    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        result.textContent = 'Please enter valid numbers';
        return null;
    }

    return [num1, num2];
}

function add() {
    const n = calculate();
    if (!n) return;
    result.textContent = 'Result: ' + (n[0] + n[1]);
}

function subtract() {
    const n = calculate();
    if (!n) return;
    result.textContent = 'Result: ' + (n[0] - n[1]);
}

function multiply() {
    const n = calculate();
    if (!n) return;
    result.textContent = 'Result: ' + (n[0] * n[1]);
}

function divide() {
    const n = calculate();
    if (!n) return;

    if (n[1] === 0) {
        result.textContent = 'Cannot divide by zero';
        return;
    }

    result.textContent = 'Result: ' + (n[0] / n[1]);
}

document.getElementById('operations').onclick = e => {
    switch (e.target.dataset.op) {
        case '+': add(); break;
        case '-': subtract(); break;
        case '*': multiply(); break;
        case '/': divide(); break;
    }
};
