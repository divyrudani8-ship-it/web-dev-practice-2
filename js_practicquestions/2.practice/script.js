/*
    TASK 1
•Find the <ul> → add a red border
•Find the <h2> → change its text to "Shopping Cart"
*/ 

let ulElem = document.querySelector("ul");
ulElem.style.border = "5px solid red";

let ulElemenent = document.querySelector("ul");
ulElemenent.style.backgroundColor = "pink";

let h2Element = document.querySelector("h2");
h2Element.textContent = "Shopping Cart";

/*
    TASK 2

1. Print the text of #bye
2. Change #greeting to "Bye again"
3. Change the background of .info to "lightblue" 
*/ 

let byeP = document.querySelector("#bye");
console.log(byeP.textContent);

let changeBy = document.querySelector("#greeting");
changeBy.textContent="Bye again";

let back = document.querySelector(".info");
back.style.backgroundColor ="lightblue";

