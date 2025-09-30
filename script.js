document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelector('.buttons');

    let displayValue = '0';
    let firstValue = null;
    let operator = null;
    let waitingForSecondValue = false;

    function updateDisplay() {
        display.textContent = displayValue;
    }

    updateDisplay();

    buttons.addEventListener('click', (event) => {
        const element = event.target;
        if (!element.matches('button')) return;

        const key = element.dataset.key;

        switch (key) {
            case '+':
            case '-':
            case '*':
            case '/':
                handleOperator(key);
                break;
            case '.':
                inputDecimal();
                break;
            case 'clear':
                clear();
                break;
            case '=':
                handleOperator('=');
                break;
            default: // Numbers
                inputNumber(key);
        }
        updateDisplay();
    });

    function inputNumber(num) {
        if (waitingForSecondValue) {
            displayValue = num;
            waitingForSecondValue = false;
        } else {
            displayValue = displayValue === '0' ? num : displayValue + num;
        }
    }

    function inputDecimal() {
        if (!displayValue.includes('.')) {
            displayValue += '.';
        }
    }

    function handleOperator(nextOperator) {
        const value = parseFloat(displayValue);

        if (operator && waitingForSecondValue) {
            operator = nextOperator;
            return;
        }

        if (firstValue === null) {
            firstValue = value;
        } else if (operator) {
            const result = calculate(firstValue, value, operator);
            displayValue = `${parseFloat(result.toFixed(7))}`;
            firstValue = result;
        }

        waitingForSecondValue = true;
        operator = nextOperator;
    }

    function calculate(first, second, op) {
        if (op === '+') return first + second;
        if (op === '-') return first - second;
        if (op === '*') return first * second;
        if (op === '/') return first / second;
        return second;
    }

    function clear() {
        displayValue = '0';
        firstValue = null;
        operator = null;
        waitingForSecondValue = false;
    }
});