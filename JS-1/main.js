const num1Txt = document.getElementById("num1");
const num2Txt = document.getElementById("num2");

const sumTxt = document.getElementById("sum");
const diffTxt = document.getElementById("difference");
const prodTxt = document.getElementById("product");
const quoTxt = document.getElementById("quotient");

function calculate() {

    if(num1Txt.value !== "" && num2Txt.value !== ""){

        let num1 = parseFloat(num1Txt.value);
        let num2 = parseFloat(num2Txt.value);

        sumTxt.innerHTML = num1 + num2;
        diffTxt.innerHTML = num1 - num2;
        prodTxt.innerHTML = num1 * num2;

        if(num2 == 0){
            quoTxt.innerHTML = "Cannot divide by zero";
        }else{
            quoTxt.innerHTML = num1 / num2;
        }
    }

}

function clearEntries(){

    num1Txt.value = "";
    num2Txt.value = "";

    sumTxt.innerHTML = "";
    diffTxt.innerHTML = "";
    prodTxt.innerHTML = "";
    quoTxt.innerHTML = "";

}