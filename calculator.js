//   CALCULATION HISTORY
const history = [];


//   ADD TO HISTORY
function addToHistory(num1, num2, operator, result) {
  const record = {
    operand1: num1,
    operand2: num2,
    operator: operator,
    result: result
  };

  history.push(record);
}


//   BASIC OPERATIONS

function add(num1, num2) {
  const result = num1 + num2;
  addToHistory(num1, num2, "+", result);
  return result;
}

function subtract(num1, num2) {
  const result = num1 - num2;
  addToHistory(num1, num2, "-", result);
  return result;
}

function multiply(num1, num2) {
  const result = num1 * num2;
  addToHistory(num1, num2, "*", result);
  return result;
}

function divide(num1, num2) {
  if (num2 === 0) {
    console.log("Error: Cannot divide by zero.");
    return null;
  }

  const result = num1 / num2;
  addToHistory(num1, num2, "/", result);
  return result;
}


//   DISPLAY HISTORY
function displayHistory() {
  if (history.length === 0) {
    console.log("No calculations stored yet.");
    return;
  }

  console.log("=== Calculation History ===");

  history.forEach((entry, index) => {
    console.log(
      `${index + 1}. ${entry.operand1} ${entry.operator} ${entry.operand2} = ${entry.result}`
    );
  });
}


//   TEST THE PROGRAM
console.log(add(5, 3));        // 8
console.log(subtract(10, 4));  // 6
console.log(multiply(7, 6));   // 42
console.log(divide(20, 5));    // 4
console.log(divide(10, 0));    // Error

displayHistory();