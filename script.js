console.log("helloWorld")

var humanScore = 0
var computerScore = 0

function getComputerChoice(){
    let choiceId = Math.floor(Math.random() * 100)
    if (choiceId <= 33){return "rock"}
    if (choiceId > 33 && choiceId <= 66){return "paper"}
    return "scissors"
}

function getHumanChoice(){
    let userInput = prompt("Please choose rock, paper, or scissors")
    return userInput
}

//playRound(humanSelection, computerSelection)

function playGame(){

    function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase()

    if (humanChoice === computerChoice){return console.log("It's a tie!")}
    if (humanChoice === "paper"){
        if (computerChoice === "rock"){
            humanScore += 1
            return console.log("You win! Paper beats rock!")
        } else {
            computerScore += 1
            return console.log("You lose... Scissors beats paper.")
        }
    }
    if (humanChoice === "rock"){
        if (computerChoice === "scissors"){
            humanScore += 1
            return console.log("You win! Rock beats scissors!")
        } else {
            computerScore += 1
            return console.log("You lose... Paper beats rock.")
        }
    }
    if (humanChoice === "scissors"){
        if (computerChoice === "paper"){
            humanScore += 1
            return console.log("You win! Scissors beats paper!")
        } else {
            computerScore += 1
            return console.log("You lose... Rock beats scissors.")
        }
    }
}
    for (i = 1; i <= 5; i += 1){
        var humanSelection = getHumanChoice()
        var computerSelection = getComputerChoice()
        playRound(humanSelection, computerSelection)
    
    }
}

playGame()
console.log("Human: " + humanScore)
console.log("Computer: " + computerScore)