const display = document.getElementById('display');

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    const expression = display.value;
    
    // 1. Identify the operator used
    const operators = ['+', '-', '*', '/'];
    let selectedOperator = null;

    for (let op of operators) {
        if (expression.includes(op)) {
            selectedOperator = op;
            break;
        }
    }

    if (!selectedOperator) return; // No math to do

    // 2. Split the string (Industry-Standard Manual Parsing)
    const parts = expression.split(selectedOperator);
    
    // Guard clause: Ensure we have two numbers to work with
    if (parts.length !== 2 || parts[1] === "") return;

    const num1 = parseFloat(parts[0]);
    const num2 = parseFloat(parts[1]);

    // 3. Execution Phase
    let result;
    switch (selectedOperator) {
        case '+': result = num1 + num2; break;
        case '-': result = num1 - num2; break;
        case '*': result = num1 * num2; break;
        case '/': 
            result = num2 !== 0 ? num1 / num2 : "Error: Div by 0"; 
            break;
    }

    display.value = result;
}