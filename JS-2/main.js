const firstTxt = document.getElementById("fname");
const middleTxt = document.getElementById("mname");
const lastTxt = document.getElementById("lname");

const fullTxt = document.getElementById("fullname");

function generate(){

    fullTxt.innerHTML =
    "<b>" +
    firstTxt.value + " " +
    middleTxt.value + " " +
    lastTxt.value +
    "</b>";

}

function clearEntries(){

    firstTxt.value="";
    middleTxt.value="";
    lastTxt.value="";
    fullTxt.innerHTML="";

}