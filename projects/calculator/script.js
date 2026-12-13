let firstNumber = "";
let operator = "";
let secondNumber = "";
let showingResult = false;
const message = "Nice try!";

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
    if (b === 0 ) {
        return message;
    }
    return a / b;
}

function operate(operator, a, b) {
    a = Number(a);
    b = Number(b);
    let result;

    if (operator === "+") {
        result = add(a, b);
    } else if (operator === "-") {
        result = subtract(a, b);
    } else if (operator === "*") {
        result = multiply(a, b);
    } else if (operator === "/") {
        result = divide(a, b);
    } else {
        result = 0;
    }

    if (typeof result === "number") {
        result = Number(result.toFixed(2));
    }
    return result;
}

function clearAll() {
    firstNumber = "";
    operator = "";
    secondNumber = "";
    updateDisplay(0);
    showingResult = false;
    updatePointButton();
}

function clearEntry() {
    if (showingResult) {
        return;
    }

    if (operator === "") {
        firstNumber = firstNumber.slice(0, -1);
        updateDisplay(firstNumber || 0);
    } else if (secondNumber === "") {
        operator = "";
        updateDisplay(firstNumber);
    } else {
        secondNumber = secondNumber.slice(0, -1);
        updateDisplay(`${firstNumber} ${operator} ${secondNumber}`);
    }
    updatePointButton();
}

function updateDisplay(value) {
    display.textContent = value;
}

function updatePointButton() {
    const current = operator === "" ? firstNumber : secondNumber;
    pointButton.disabled = String(current).includes(".");
}

const digits = document.querySelectorAll(".digit");
const operators = document.querySelectorAll(".operator");
const clearButton = document.querySelector("#ac-btn");
const clearEntryButton = document.querySelector("#ce-btn");
const pointButton = document.querySelector("#point-btn");
const resultButton = document.querySelector("#result-btn");
const display = document.querySelector(".display");

digits.forEach((digitBtn) => digitBtn.addEventListener("click", () => {
    if (showingResult) {
        firstNumber = "";
        showingResult = false;
    }

    if (operator === "") {
        firstNumber += digitBtn.textContent;
        updateDisplay(firstNumber);
    } else {
        secondNumber += digitBtn.textContent;
        updateDisplay(`${firstNumber} ${operator} ${secondNumber}`);
    }
    updatePointButton();
}));

operators.forEach((operatorBtn) => operatorBtn.addEventListener("click", () => {
    if (firstNumber === message) {
        return;
    } else if (firstNumber !== "" && operator !== "" && secondNumber !== "") {
        firstNumber = String(operate(operator, firstNumber, secondNumber));
        secondNumber = "";
        if (firstNumber === message) {
            updateDisplay(firstNumber);
            showingResult = true;
            operator = "";
        } else {
            operator = operatorBtn.textContent;
            showingResult = false;
            updateDisplay(`${firstNumber} ${operator}`);
        }
    } else if (firstNumber !== "") {
        operator = operatorBtn.textContent;
        showingResult = false;
        updateDisplay(`${firstNumber} ${operator}`);
    }
    updatePointButton();
}));

clearButton.addEventListener("click", () => {
    clearAll();
});

clearEntryButton.addEventListener("click", () => {
    clearEntry();
});

pointButton.addEventListener("click", () => {
    if (showingResult) {
        firstNumber = "";
        showingResult = false;
    }

    if (operator === "") {
        if (firstNumber.includes(".")) {
            return;
        } else if (firstNumber === "") {
            firstNumber += "0.";
        } else {
            firstNumber += ".";
        }
        updateDisplay(`${firstNumber}`)
    } else {
        if (secondNumber.includes(".")) {
            return;
        } else if (secondNumber === "") {
            secondNumber += "0.";
        } else {
            secondNumber += ".";
        }
        updateDisplay(`${firstNumber} ${operator} ${secondNumber}`)
    }
    updatePointButton();
});

resultButton.addEventListener("click", () => {
    if (firstNumber !== "" && operator !== "" && secondNumber !== "") {
        let result = operate(operator, firstNumber, secondNumber); 
        updateDisplay(result);
        showingResult = true;
        firstNumber = String(result);
        operator = "";
        secondNumber = "";
        updatePointButton();
    }
});