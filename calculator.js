const screen=document.getElementById("screenOutput");
const clear=document.getElementById("clear");
const number=document.querySelectorAll(".buttons.num");
const operationButtons=document.querySelectorAll('[id="cal"]');

let currentInput='';
let previousInput='';
let currentOperation=null;

function updateScreen(value){
    screen.textContent=value ||'0';
}
updateScreen('');

number.forEach(button => {

    button.addEventListener("click", () => {

        if(button.classList.contains("num")){
            handleNumber(button.textContent);
        }

    });

});

operationButtons.forEach(button => {

    button.addEventListener("click", () => {

        handleOperator(button.textContent);

    });

});

function handleNumber(num){
    currentInput += num;

    if(currentOperation === null){
        updateScreen(currentInput);
    } else {
        updateScreen(previousInput + currentOperation + currentInput);
    }
}

function handleOperator(op){

    if(op === "="){
        calculate();
        currentOperation = null;
        return;
    }

    if(currentInput === "") return;

    if(previousInput && currentInput){
        calculate();
    }

    previousInput = currentInput;
    currentInput = "";
    currentOperation = (op === "X") ? "*" : op;

    updateScreen(previousInput + op);
}
function calculate(){
    let result;
    console.log(previousInput);
    console.log(currentInput);
    console.log(currentOperation);
    const prev=parseFloat(previousInput);
    const current=parseFloat(currentInput);

    if(isNaN(prev)|| isNaN(current))
        return;
    switch(currentOperation){
        case '+':
            result=prev+current;
            break;
        case '-':
            result=prev-current;
            break;
        case '*':
            result=prev*current;
            break;
        case '/':
            try{
                if(current===0){
                    throw new Error("DivZero");
                }
                result=prev/current;
            }
            catch(error){
                result="Error";
            }
            break;
        default:
            return;
    }
    if(typeof result==='number' && !Number.isInteger(result)){
        result=Math.round(result*100000)/100000;
    }
    currentInput=result.toString();
    previousInput='';
    updateScreen(currentInput);
}
clear.addEventListener("click", () => {

    currentInput = "";
    previousInput = "";
    currentOperation = null;

    updateScreen("");

});

document.addEventListener("keydown", function(event){

    const key = event.key;

    if(key >= "0" && key <= "9"){
        handleNumber(key);
    }

    else if(key === "+" || key === "-" || key === "*" || key === "/"){
        handleOperator(key);
    }

    else if(key === "Enter"){
        handleOperator("=");
    }

    else if(key === "Escape"){
        currentInput = "";
        previousInput = "";
        currentOperation = null;
        updateScreen("");
    }

});