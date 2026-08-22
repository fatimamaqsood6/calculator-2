const mainScreen = document.getElementById('mainScreen');
const historyScreen = document.getElementById('historyScreen');
const calcBody = document.getElementById('calcBody');
const powerIndicator = document.getElementById('powerIndicator');

let currentInput = '0';
let calculationFinished = false;
let isPoweredOn = true;
let isLightOn = false;

function updateScreen() {
    if (!isPoweredOn) return;
    mainScreen.textContent = currentInput;
}

function appendValue(value) {
    if (!isPoweredOn) return;

    if (calculationFinished) {
        if (!isNaN(value) || value === 'Math.PI') {
            currentInput = '';
        }
        calculationFinished = false;
    }

    if (currentInput === '0' && !isNaN(value) && value !== '.') {
        currentInput = value;
    } else {
        currentInput += value;
    }
    updateScreen();
}

function clearScreen() {
    if (!isPoweredOn) return;
    currentInput = '0';
    historyScreen.textContent = '';
    updateScreen();
}

function deleteChar() {
    if (!isPoweredOn) return;
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateScreen();
}

function calculateResult() {
    if (!isPoweredOn) return;
    try {
        historyScreen.textContent = currentInput;
        
        let expression = currentInput
            .replace(/sin\(/g, 'Math.sin(Math.PI / 180 * ')
            .replace(/cos\(/g, 'Math.cos(Math.PI / 180 * ')
            .replace(/tan\(/g, 'Math.tan(Math.PI / 180 * ')
            .replace(/log\(/g, 'Math.log10(')
            .replace(/ln\(/g, 'Math.log(')
            .replace(/sqrt\(/g, 'Math.sqrt(');

        let result = eval(expression);
        
        if (!Number.isInteger(result)) {
            result = parseFloat(result.toFixed(8));
        }

        currentInput = String(result);
        calculationFinished = true;
        updateScreen();
    } catch (error) {
        mainScreen.textContent = 'Error';
        currentInput = '0';
        calculationFinished = true;
    }
}

// Power Toggle Function
function togglePower() {
    isPoweredOn = !isPoweredOn;
    if (isPoweredOn) {
        calcBody.classList.remove('powered-off');
        powerIndicator.textContent = 'M-ON';
        currentInput = '0';
        updateScreen();
    } else {
        calcBody.classList.add('powered-off');
        mainScreen.textContent = '';
        historyScreen.textContent = '';
        powerIndicator.textContent = '';
        // Turn off light automatically if power goes off
        isLightOn = false;
        calcBody.classList.remove('light-active');
    }
}

// Light / Backlight Toggle Function
function toggleLight() {
    if (!isPoweredOn) return;
    isLightOn = !isLightOn;
    if (isLightOn) {
        calcBody.classList.add('light-active');
    } else {
        calcBody.classList.remove('light-active');
    }
}