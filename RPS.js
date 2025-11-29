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
    while ((choice != "rock") && (choice != "paper") && (choice != "scissors")) {
        alert("Incorrect choice");
        choice = prompt("What's your choice?");
    }
    return choice;
}

alert(getHumanChoice());