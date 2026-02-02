const result = document.querySelector('.result')
const spanYour = document.querySelector('.your')
const spanMachine = document.querySelector('.machine')
let your = 1
let alexa = 1
const playHuman = (humanChoice) => {
    console.log(humanChoice);
    console.log(`Return ${playMachine}`);

    playTheGame(humanChoice, playMachine())
}

const playMachine = () => {
    const choices = ['rock', 'paper', 'scissors']
    const randomNumber = Math.floor(Math.random() * 3)
    return choices[randomNumber]
}

const playTheGame = (human, machine) => {
    console.log(`Humano: ${human}
Maquina: ${machine}`
    )

    if (human === machine) {
        result.innerHTML = "Deu empate!"
    }
    else if ((human === 'paper' && machine === 'rock') || (human === 'rock' && machine === 'scissors') || (human === 'scissors' && machine === 'paper')) {
        result.innerHTML = "Você Ganhou!"
        spanYour.innerHTML = your ++
    }
    else {
        result.innerHTML = "Você perdeu para a Alexa!"
        spanMachine.innerHTML = alexa ++
    }
}