console.log("helloWorld")

var humanScore = 0
var computerScore = 0




function getComputerChoice(){
    let choiceId = Math.floor(Math.random() * 100)
    if (choiceId <= 33){return "rock"}
    if (choiceId > 33 && choiceId <= 66){return "paper"}
    return "scissors"
}

/*function getHumanChoice(){
    let userInput = prompt("Please choose rock, paper, or scissors")
    return userInput
}*/

const div = document.querySelector(".container")
const rockButton = document.createElement("button")
div.appendChild(rockButton)
const paperButton = document.createElement("button")
div.appendChild(paperButton)
const scissorsButton = document.createElement("button")
div.appendChild(scissorsButton)
const displayDiv = document.createElement("div")
div.appendChild(displayDiv)
const scoreDiv = document.createElement("div")
div.appendChild(scoreDiv)

rockButton.textContent = "I choose Rock."
paperButton.textContent = "I choose Paper."
scissorsButton.textContent = "I choose Scissors."

rockButton.addEventListener('click', () => {
    var computerSelection = getComputerChoice()
    displayDiv.textContent = ""
    displayDiv.textContent = playRound("rock", computerSelection)
    scoreDiv.textContent = ""
    if (humanScore >= 5 || computerScore >= 5){
        scoreDiv.textContent = `Game over! It was a first to five points!
        Final Score - Human Score: ${humanScore}, Computer Score: ${computerScore}`
        humanScore = 0
        computerScore = 0
    } else {
        scoreDiv.textContent = `Human Score: ${humanScore}, Computer Score: ${computerScore}`
    }
})

paperButton.addEventListener('click', () => {
    var computerSelection = getComputerChoice()
    displayDiv.textContent = ""
    displayDiv.textContent = playRound("paper", computerSelection)
    scoreDiv.textContent = ""
    if (humanScore >= 5 || computerScore >= 5){
        scoreDiv.textContent = `Game over! It was a first to five points!
        Final Score - Human Score: ${humanScore}, Computer Score: ${computerScore}`
        humanScore = 0
        computerScore = 0
    } else {
        scoreDiv.textContent = `Human Score: ${humanScore}, Computer Score: ${computerScore}`
    }
})

scissorsButton.addEventListener('click', () => {
    var computerSelection = getComputerChoice()
    displayDiv.textContent = ""
    displayDiv.textContent = playRound("scissors", computerSelection)
    scoreDiv.textContent = ""
    if (humanScore >= 5 || computerScore >= 5){
        scoreDiv.textContent = `Game over! It was a first to five points!
        Final Score - Human Score: ${humanScore}, Computer Score: ${computerScore}`
        humanScore = 0
        computerScore = 0
    } else {
        scoreDiv.textContent = `Human Score: ${humanScore}, Computer Score: ${computerScore}`
    }
})


function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice){return "It's a tie!"}
    if (humanChoice === "paper"){
        if (computerChoice === "rock"){
            humanScore += 1
            return "You win! Paper beats rock!"
        } else {
            computerScore += 1
            return "You lose... Scissors beats paper."
        }
    }
    if (humanChoice === "rock"){
        if (computerChoice === "scissors"){
            humanScore += 1
            return "You win! Rock beats scissors!"
        } else {
            computerScore += 1
            return "You lose... Paper beats rock."
        }
    }
    if (humanChoice === "scissors"){
        if (computerChoice === "paper"){
            humanScore += 1
            return "You win! Scissors beats paper!"
        } else {
            computerScore += 1
            return "You lose... Rock beats scissors."
        }
    }
}


console.log("Human: " + humanScore)
console.log("Computer: " + computerScore)