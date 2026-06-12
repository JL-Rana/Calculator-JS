const resultElement=document.getElementById("result");
const clearbtn = document.getElementById("all-clear");
const deletebtn = document.getElementById("delet");
const dividebtn = document.getElementById("devide");
const multiplybtn = document.getElementById("multiply");
const minusbtn = document.getElementById("minus");
const addbtn = document.getElementById("plus");
const decimalbtn = document.getElementById("decimal");
const equalbtn = document.getElementById("equal");
const numberbtns= document.querySelectorAll(".number");

let result = "";
let oparation ="";
let prevOparand=0;

const appandNumber = (number) =>{
    if(number === '.' && result.includes('.')){
        return;
    }
    result+= number;
    updateDisplay();
}

const updateDisplay = () => {
    if(oparation){
        resultElement.innerText = `${prevOparand} ${oparation} ${result}`;
    } else{

        resultElement.innerText=result;
    }

}

const selectOparator = (oparatorValue) =>{
    if(result === '') return;

    if(oparation !== '' && prevOparand !== ''){
        calculateResulet();
    }
    oparation = oparatorValue;
    prevOparand = result;
    result = '';
    updateDisplay();
}

const calculateResulet = ()=>{
    let temp;
    let prev = prevOparand;
    let curent = result;

    if(isNaN(prev) || isNaN(curent)) return;

    switch (oparation) {
        case '+':
            temp = prev + curent;
            break;

        case '-':
            temp = prev - curent;
            break;
        
        case 'X':
            temp = prev * curent;
            break;
        
        case '/':
            temp = prev / curent;
            break;
        default:
            return;
    }

    result = temp.toString();
    oparation = '';
    prevOparand = '';
}

numberbtns.forEach(button =>{
    button.addEventListener('click', ()=>{
        appandNumber(button.innerText);
    })
})

decimalbtn.addEventListener('click',()=>appandNumber('.'));
addbtn.addEventListener('click',()=>selectOparator('+'));
minusbtn.addEventListener('click',()=>selectOparator('-'));
multiplybtn.addEventListener('click',()=>selectOparator('X'));
dividebtn.addEventListener('click',()=>selectOparator('/'));
equalbtn.addEventListener('click',()=>{
    if(result ==='') return;
    calculateResulet();
    updateDisplay();
});

clearbtn.addEventListener('click',()=>{
    result ='';
    prevOparand ='';
    oparation = '';
    updateDisplay();
});

deletebtn.addEventListener('click', ()=>{
    if(result === '') return;
    result = result.slice(0,-1);
    updateDisplay();
})
