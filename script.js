let secretNumber = 7;

const button = document.getElementById("checkBtn");
const message = document.getElementById("message");

function checkGuess() {

    let userGuess =
    Number(document.getElementById("guess").value);

    if(userGuess === secretNumber){
        message.textContent = "Correct!";
    }
    else if(userGuess > secretNumber){
        message.textContent = "Too High!";
    }
    else{
        message.textContent = "Too Low!";
    }
}

button.addEventListener("click", checkGuess);