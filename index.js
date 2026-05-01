//operations
function add(a,b){
return(a+b)
}

function substract(a, b){
return(a-b)
}

function devide(a, b){
return(a/b)
}

function multiply(a, b){
return(a*b)
}

//the variables of the calculation
let var1='';
let arr1=[];
let operator='';
let var2='';
let arr2=[];


//the function that calculates
function operate () {
    if (operator==='+'){
        return(add(var1,var2))
    }
    if(operator==='-'){
        return(substract(var1,var2))
    }
    if(operator==='/'){
        return(devide(var1,var2))
    }
    if(operator==='*'){
        return(multiply(var1,var2))
    }
}
//referencing the numbers buttons
let NumButtons=document.querySelectorAll('.number');

let arr=Array.from(NumButtons)
             .map(numButton=>numButton.textContent);

//referencing the operators buttons
let operators=document.querySelectorAll('.operator');
let operatorsArr= Array.from(operators)
                       .map(operator=> operator.textContent) 




//updating the first variable
function updateVar1(num){
    arr1.push(num)
    var1=Number(arr1.join(''))
}


NumButtons[0].addEventListener('click', ()=> updateVar1(1));
NumButtons[1].addEventListener('click', ()=> updateVar1(2));
NumButtons[2].addEventListener('click', ()=> updateVar1(3));
NumButtons[3].addEventListener('click', ()=> updateVar1(4));
NumButtons[4].addEventListener('click', ()=> updateVar1(5));
NumButtons[5].addEventListener('click', ()=> updateVar1(6));
NumButtons[6].addEventListener('click', ()=> updateVar1(7));
NumButtons[7].addEventListener('click', ()=> updateVar1(8));
NumButtons[8].addEventListener('click', ()=> updateVar1(9));
NumButtons[9].addEventListener('click', ()=> updateVar1(0));

// updating the operator
function updateOp(op){
    operator=op;
}

operators[0].addEventListener('click', ()=> updateOp('+'));
operators[1].addEventListener('click', ()=> updateOp('-'));
operators[2].addEventListener('click', ()=> updateOp('/'));
operators[3].addEventListener('click', ()=> updateOp('*'));
