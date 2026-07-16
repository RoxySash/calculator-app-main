

const slider = document.getElementById("myRange");
 const myBody = document.querySelector("body");
 const calBtns = document.querySelectorAll(".btns");

slider.addEventListener("change", () => {
  let value = slider.value;

  if(value == 2) {


  myBody.classList.toggle("themetwobg");
    calBtns.classList.toggle("")

  } else if(value == 3) {
     myBody.classList.toggle("themethreebg");
  } else {
    
   
  }
})
 



const equalBtn = document.getElementById("equalBtn");


let currentInput = '';
let currentOperation = '';
let previousInput = '';


function appendValue(number) {
  currentInput += number;
  
  document.getElementById("inputArea").value = `${previousInput} ${currentOperation} ${currentInput}`;
  
}



function deleteLast() {
  document.getElementById("inputArea").value = document.getElementById("inputArea").value.slice(0, -1);
}

function appendOperation(operation) {
  if(currentInput === '') return;
  if(previousInput !== '') {
    calculate();
  } 
  currentOperation = operation;
  previousInput = currentInput;
  currentInput = '';
  document.getElementById("inputArea").value = `${previousInput} ${currentOperation}`;
}

function calculate() {
  if (previousInput === '' || currentInput === '') return;
  let result;
  let prev = parseFloat(previousInput);
  let current = parseFloat(currentInput);


  switch (currentOperation) {
    case '+': 
    result = prev + current;
    break;
    case '-':
      result = prev - current;
      break;
      case '*':
        result = prev * current;
        break;
        case '/':
          if(current === 0){
            alert("Cannot divide by zero");
            return;
          }
          result = prev / current;
          break;
          default: 
          return;
  }

  currentInput = result.toString();
  currentOperation = '';
  previousInput = '';
 document.getElementById("inputArea").value = currentInput;
}

function clearResult() {
   currentInput = '';
   previousInput = '';
 currentOperation = '';
 
  document.getElementById("inputArea").value = "";
}