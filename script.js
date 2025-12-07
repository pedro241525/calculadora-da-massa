
let currentOperand = '0';
let previousOperand = '';
let operation = undefined;


const currentOperandTextElement = document.getElementById('current-operand');
const previousOperandTextElement = document.getElementById('previous-operand');
const historyListElement = document.getElementById('history-list');


function appendNumber(number) {
    if (number === '.' && currentOperand.includes('.')) return;
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number.toString();
    } else {
        currentOperand = currentOperand.toString() + number.toString();
    }
    updateDisplay();
}


function chooseOperation(op) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        compute();
    }
    operation = op;
    previousOperand = currentOperand;
    currentOperand = '';
    updateDisplay();
}


function compute() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '*':
            computation = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert("Erro: Divisão por zero!");
                clearDisplay();
                return;
            }
            computation = prev / current;
            break;
        default:
            return;
    }

    
    addToHistory(prev, operation, current, computation);

    currentOperand = computation;
    operation = undefined;
    previousOperand = '';
    updateDisplay();
}


function clearDisplay() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
    updateDisplay();
}


function deleteLast() {
    currentOperand = currentOperand.toString().slice(0, -1);
    if (currentOperand === '') currentOperand = '0';
    updateDisplay();
}


function updateDisplay() {
    currentOperandTextElement.innerText = currentOperand;
    if (operation != null) {
       
        let visualOp = operation === '*' ? '×' : operation === '/' ? '÷' : operation;
        previousOperandTextElement.innerText = `${previousOperand} ${visualOp}`;
    } else {
        previousOperandTextElement.innerText = '';
    }
}


function addToHistory(num1, op, num2, result) {
    const li = document.createElement('li');
    let visualOp = op === '*' ? '×' : op === '/' ? '÷' : op;
    

    li.innerText = `${num1} ${visualOp} ${num2} = ${result}`;
    
  
    historyListElement.prepend(li);
}

function clearHistory() {
    historyListElement.innerHTML = '';
}