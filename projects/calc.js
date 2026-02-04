function plus() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    isNegative(num1 + num2);
    document.getElementById("output").innerHTML = String(num1 + num2);
}

function minus() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    isNegative(num1 - num2);
    document.getElementById("output").innerHTML = String(num1 - num2);
}

function multiply() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    isNegative(num1 * num2);
    document.getElementById("output").innerHTML = String(num1 * num2);
}

function divide() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    if (num2 === 0) {
        document.getElementById("output").innerHTML = "Divide by Zero Error";
    } else {
        isNegative(num1 / num2);
        document.getElementById("output").innerHTML = String(num1 / num2);
    }
}

function clearInput() {
    document.getElementById("output").innerHTML = "";
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("num1").style.margin = "auto";
    document.getElementById("num2").style.margin = "auto";
    document.getElementById("js-calc").style.backgroundImage = "url('calc-background.webp')";
}

function power() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let out = num1;
    for(let i = 1; i < Math.abs(num2); i++) {
        out *= num1;
    }
    if(num2 < 0) {
        out = 1 / out;
    }

    isNegative(out)
    document.getElementById("output").innerHTML = String(out);
}

function isNegative(num) {

    // Code to implement the silly calculator fun. Threw it
    // Inside this function because it is called on every button press beside clear.
    let randomNum = Math.random();
    if(randomNum < 0.2) {
        document.getElementById("js-calc").style.backgroundImage = "none";
        document.getElementById("js-calc").style.backgroundColor = "burlywood";
    } else if(randomNum < 0.4) {
        document.getElementById("js-calc").style.backgroundImage = "none";
        document.getElementById("js-calc").style.backgroundColor = "green";
    } else if(randomNum < 0.6) {
        document.getElementById("js-calc").style.backgroundImage = "none";
        document.getElementById("js-calc").style.backgroundColor = "blue";
    } else if(randomNum < 0.8) {
        document.getElementById("js-calc").style.backgroundImage = "none";
        document.getElementById("js-calc").style.backgroundColor = "yellow";
    } else {
        document.getElementById("js-calc").style.backgroundImage = "none";
        document.getElementById("js-calc").style.backgroundColor = "orange";
    }

    if (num < 0) {
        document.getElementById("num1").style.marginLeft = "auto";
        document.getElementById("num2").style.margin = "auto";
        document.getElementById("num1").style.marginLeft = "10vw";
        document.getElementById("num2").style.marginRight = "10vw";
        document.getElementById("output").style.margin = "auto";
        document.getElementById("output").style.marginRight = "5vw";
        document.getElementById("output").style.color="red";
    } else {
        document.getElementById("output").style.color="black";
        document.getElementById("output").style.margin = "auto";
        document.getElementById("output").style.marginLeft = "5vw";
        document.getElementById("num1").style.marginLeft = "auto";
        document.getElementById("num2").style.margin = "auto";
        document.getElementById("num1").style.marginRight = "10vw";
        document.getElementById("num2").style.marginLeft = "10vw";
    }
}
clear();
