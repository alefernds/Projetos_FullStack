var randomNumber = Math.floor(Math.random() * 100); 

function checkGuess() {
    var userInput = parseInt(document.getElementById("guessInput").value);


    if (isNaN(userInput) || userInput < 0 || userInput > 99) {
        alert("Por favor, digite um número inteiro entre 0 e 99.");
        return;
    }

    if (userInput === randomNumber) {
        document.getElementById("Info").innerHTML=("Parabéns! Você acertou o número.");
        document.body.style.backgroundColor = "rgb(13, 95, 13)"; 
    } else if (userInput < randomNumber) {
        document.getElementById("Info").innerHTML=("O número é maior. Tente novamente.");
        document.getElementById("maiorLista").innerHTML += "<ul>" + userInput + "</ul>";
        document.body.style.backgroundColor = "rgb(145, 14, 14)";
    } else {
        document.getElementById("Info").innerHTML=("O número é menor. Tente novamente.");
        document.getElementById("menorLista").innerHTML += "<ul>" + userInput + "</ul>";
        document.body.style.backgroundColor = "rgb(145, 14, 14)";
    }


}
