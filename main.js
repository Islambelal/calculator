const display = document.getElementById('display');

function appendValue(value) {
    // Prevent multiple operators in a row
    const lastChar = display.value.slice(-1);
    const operators = ['/', '*', '-', '+', '%'];
    
    if (operators.includes(value) && operators.includes(lastChar)) {
        return;
    }
    
    // Handle decimal point
    if (value === '.') {
        const currentNumber = display.value.split(/[+\-*/%]/).pop();
        if (currentNumber.includes('.')) {
            return;
        }
    }
    
    display.value += value;
}

function clearDisplay() {
    display.value = '';
    display.focus();
}

function deleteLastChar() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        if (!display.value) {
            return;
        }
        
        // Safe calculation using Function constructor instead of eval
        const result = Function('return ' + display.value)();
        
        // Format the result
        if (typeof result === 'number') {
            // Limit decimal places to 10
            display.value = Math.round(result * 10000000000) / 10000000000;
        } else {
            display.value = 'Error';
        }
    } catch (error) {
        display.value = 'Error';
    }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        appendValue(e.key);
    } else if (e.key === '.') {
        appendValue('.');
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        appendValue(e.key);
    } else if (e.key === '%') {
        appendValue('%');
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        deleteLastChar();
    } else if (e.key.toLowerCase() === 'c') {
        e.preventDefault();
        clearDisplay();
    }
});

// Set initial focus
display.focus();
