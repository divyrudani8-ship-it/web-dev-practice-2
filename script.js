let addElement= document.getElementById("add");
let subtractElement =document.getElementById("subtract");
let multiplyElement= document.getElementById("multiply");
let divisionElement= document.getElementById("divide");

let input1Element = document.getElementById("num1");
let input2Element = document.getElementById("num2");

let calculatedElement = document.getElementById("calculate");
let outputElement = document.getElementById("output");

let selectedElement = '';
let selectedOperator = null;

addElement.addEventListener("click", function(){
 
if( selectedElement){
    selectedElement.style.backgroundColor = "";

}

selectedElement = addElement;
selectedOperator= '+';
addElement.style.backgroundColor= "lightblue";
});

subtractElement.addEventListener("click", function(){
 
if( selectedElement){
    selectedElement.style.backgroundColor = "";

}

selectedElement = subtractElement;
selectedOperator= '-';
addElement.style.backgroundColor= "lightblue";
});

multiplyElement.addEventListener("click", function(){
 
if( selectedElement){
    selectedElement.style.backgroundColor = "";

}

selectedElement =multiplyElement;
selectedOperator = '*';
addElement.style.backgroundColor= "lightblue";
});


divisionElement.addEventListener("click", function(){
 
if( selectedElement){
    selectedElement.style.backgroundColor = "";

}

selectedElement =divisionElement;
selectedOperator= '/';
addElement.style.backgroundColor= "lightblue";
});

calculatedElement.addEventListener("click", function(){

    let value1 = Number(input1Element.value);
    let value2 = Number(input2Element.value);

    switch(selectedOperator){
        case '+':
            outputElement.textContent = value1 + value2;
            break;
        
        case '-':
            outputElement.textContent= value1 - value2;
            break;

        case '*':
            outputElement.textContent = value1*value2;
            break;

        case '/':
            outputElement.textContent = value1/value2;
            break;

        
    }
})
