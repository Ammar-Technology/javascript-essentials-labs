function performOperation() {
    let num1 = parseInt(document.getElementById('input1').value);
    let num2 = parseInt(document.getElementById('input2').value);

    if (!isNaN(num1) && !isNaN(num2)) {
        let result = calculateOperations(num1, num2);
        displayResult(result);
    } else {
        displayResult('Please enter valid numbers.');
    }
}

function calculateOperations(a, b) {
    debugger;
    let addition = a + b;
    let multiplication = a * b;
    let division = a / b;

    return `Add: ${addition}, Multiply: ${multiplication}, Divide: ${division}`;
}

function displayResult(result) {
    const resultElement = document.getElementById('result');
    resultElement.textContent = `The result is: ${result}`;
}