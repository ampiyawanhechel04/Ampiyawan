const numberTxt = document.getElementById("number");

const numbersTxt = document.getElementById("numbers");
const sumTxt = document.getElementById("sum");
const highestTxt = document.getElementById("highest");
const lowestTxt = document.getElementById("lowest");

let arr = [];

function insertNumber(){

    if(numberTxt.value !== ""){

        arr.push(parseFloat(numberTxt.value));

        numbersTxt.innerHTML = arr.join("<br>");

        let sum = 0;

        for(let i=0;i<arr.length;i++){
            sum += arr[i];
        }

        sumTxt.innerHTML = sum;
        highestTxt.innerHTML = Math.max(...arr);
        lowestTxt.innerHTML = Math.min(...arr);

        numberTxt.value = "";

    }

}

function deleteAll(){

    arr = [];

    numbersTxt.innerHTML = "";
    sumTxt.innerHTML = "";
    highestTxt.innerHTML = "";
    lowestTxt.innerHTML = "";

    numberTxt.value = "";

}