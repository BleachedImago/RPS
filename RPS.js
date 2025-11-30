let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    
    switch(choice){
        case 0:
            return "rock"
        case 1:
            return "paper"
        case 2:
            return "scissors"
    }

}

function getHumanChoice() {
    let choice = prompt("What's your choice?")
    while ((choice.toLowerCase() != "rock") && (choice.toLowerCase() != "paper") && (choice.toLowerCase() != "scissors")) {
        alert("Incorrect choice");
        choice = prompt("What's your choice?");
    }
    return choice;
}

function playRound(humanChoice, computerChoice) {

    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    if (humanChoice == computerChoice) {
        console.log("Tie, try again!")
    } else if (((humanChoice == "rock") && (computerChoice == "scissors")) || ((humanChoice == "scissors") && (computerChoice == "paper")) || ((humanChoice == "paper") && (computerChoice == "rock"))) {
        console.log("You win! " + humanChoice + " beats " + computerChoice)
        humanScore += 1;
    } else {
        console.log("You lose! " + computerChoice + " beats " + humanChoice)
        computerScore += 1;
    }

}

function playGame() { 
    for (let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }
    
    if (humanScore == computerScore) {
        console.log("Tie game! " + "Your score: " + humanScore + " Computer score: " + computerScore)
    } else if (humanScore > computerScore) {
        console.log("You win the game! " + "Your score: " + humanScore + " Computer score: " + computerScore)
    } else {
        console.log("You lose the game! " + "Your score: " + humanScore + " Computer score: " + computerScore)
    }
}

playGame();