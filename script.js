function signalChecker() {
    let colorInput = document.getElementById("colorChecker");
    let color = colorInput.value.toLowerCase().trim();
    let message = document.getElementById("message");

    let red = document.getElementById("redLight");
    let yellow = document.getElementById("yellowLight");
    let green = document.getElementById("greenLight");

    red.classList.remove("red");
    yellow.classList.remove("yellow");
    green.classList.remove("green");

   
    if (color === "red") {
        red.classList.add("red");
        message.innerHTML = "Must Stop";
        message.style.color = "red";
    } 
    else if (color === "yellow") {
        yellow.classList.add("yellow");
        message.innerHTML = "Ready to Move";
        message.style.color = "yellow";
    } 
    else if (color === "green") {
        green.classList.add("green");
        message.innerHTML = "Move Now";
        message.style.color = "green";
    } 
    else {
        message.innerHTML = "Invalid Color!";
        message.style.color = "white";
    }
}


function resetSignal() {
    let message = document.getElementById("message");
    let input = document.getElementById("colorChecker");

    let red = document.getElementById("redLight");
    let yellow = document.getElementById("yellowLight");
    let green = document.getElementById("greenLight");

    
    red.classList.remove("red");
    yellow.classList.remove("yellow");
    green.classList.remove("green");

    message.innerHTML = "";
    message.style.color = "white";

   
    input.value = "";
}

document.getElementById("colorChecker").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        signalChecker();
    }
});