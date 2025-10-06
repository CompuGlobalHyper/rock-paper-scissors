console.log("helloWorld")

function getComputerChoice(){
    let choiceId = Math.floor(Math.random() * 100)
    if (choiceId <= 33){return "rock"}
    if (choiceId > 33 && choiceId <= 66){return "paper"}
    return "scissors"
}

