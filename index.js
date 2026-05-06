//operations
function add(a,b){
    displayer.innerText=(a+b)
return(a+b)
}

function substract(a, b){
    displayer.innerText=(a-b)
return(a-b)
}

function devide(a, b){
    displayer.innerText=(a/b)
return(a/b)
}

function multiply(a, b){
    displayer.innerText=(a*b)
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
    if(operator!=='' && var2===''){
        alert('error')
        
    }
    if (operator==='+'){
        console.log(`operator in the operate function=+`)
        return(add(var1,var2))
    }
    if(operator==='-'){
        console.log(`operator in the operate function=-`)
        return(substract(var1,var2))
    }
    if(operator==='/'){
        if(var2===0){
            alert('error')
            displayer.innerText='error'
        }
        console.log(`operator in the operate function=/`)
        return(devide(var1,var2))
        
    }
    if(operator==='*'){
        console.log(`operator in the operate function=*`)
        return(multiply(var1,var2))
    }
}

// updating the operator
function updateOp(op){
    if(var1!==''){
        if(var2!==''){
            operate();
            let acc=operate()
            var1=acc;
            displayer.innerText=`${var1}`;
            arr2=[];
            var2='';
        }
        operator=op;
        displayer.innerText=`${var1}${op}`;
        }
    }

//updating the variables
function varsUpdater(num){
    if(operator===''){
        arr1.push(num)
        var1=Number(arr1.join(''))
        displayer.textContent=`${var1}`;
    }
    if(operator!==''){
        arr2.push(num)
        var2=Number(arr2.join(''))
        displayer.innerText=`${var2}`
    }
}


let displayer=document.querySelector('p');

//referencing the numbers buttons
let NumButtons=document.querySelectorAll('.number');

let arr=Array.from(NumButtons)
             .map(numButton=>numButton.textContent);

//referencing the operators buttons
let operators=document.querySelectorAll('.operator');
let operatorsArr= Array.from(operators)
                       .map(operator=> operator.textContent) 







NumButtons[0].addEventListener('click', ()=> varsUpdater(1));
NumButtons[1].addEventListener('click', ()=> varsUpdater(2));
NumButtons[2].addEventListener('click', ()=> varsUpdater(3));
NumButtons[3].addEventListener('click', ()=> varsUpdater(4));
NumButtons[4].addEventListener('click', ()=> varsUpdater(5));
NumButtons[5].addEventListener('click', ()=> varsUpdater(6));
NumButtons[6].addEventListener('click', ()=> varsUpdater(7));
NumButtons[7].addEventListener('click', ()=> varsUpdater(8));
NumButtons[8].addEventListener('click', ()=> varsUpdater(9));
NumButtons[9].addEventListener('click', ()=> varsUpdater(0));


operators[0].addEventListener('click', ()=> updateOp('+'));
operators[1].addEventListener('click', ()=> updateOp('-'));
operators[2].addEventListener('click', ()=> updateOp('/'));
operators[3].addEventListener('click', ()=> updateOp('*'));


let equalsBtn=document.querySelector('.result');

equalsBtn.addEventListener('click', ()=>operate())

let clearBtn= document.querySelector('.clearer')

function clearing(){
    var1='';
    arr1=[];
    var2='';
    arr2=[];
    operator='';
    displayer.innerText='';
}
clearBtn.addEventListener('click', ()=>clearing())
