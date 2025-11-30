// Function to update teh UI with latest Score

const initializeScore = () => {
    result.textContent = allScore.lastWinner;
    yScoreTxt.textContent = allScore.yScore;
    cScoreTxt.textContent = allScore.cScore;
    tScoreTxt.textContent = allScore.tScore;

}
//calling the function to update the UI when page loads
window.addEventListener("DOMContentLoaded", initializeScore);
//variable for controlling the autoplay functions looping and /or need only runs each sec 1s

let isAutoPlaying = false;
///declare necessary variables
const item = ['rock', 'paper', 'scissor']
let autoPlayInterval;

//Select DOM Elements
const result = document.querySelector('.result');
const yScoreTxt = document.getElementById('yScore');
const cScoreTxt = document.getElementById('cScore');
const tScoreTxt = document.getElementById('tScore');
const autoPlayBtn = document.getElementById('autoPlay')
const stopBtn = document.getElementById('stopAutoPlay')
const resetBtn = document.getElementById('resetBtn')
const optionBtns = document.querySelectorAll('.circle')

//retrieve scores from local storage or initialize them with default
let allScore = JSON.parse(localStorage.getItem("allScore")) || {
    lastWinner: "someone",
    yScore: 100,
    cScore: 100,
    tScore: 100
}

//Function to check the result of the game
const check = (choice) => {
    let comp = item[Math.floor(Math.random() * 3)]

    if (comp === choice) {
        allScore.tScore += 100;
        allScore.lastWinner = "it's a tie"
    } else if (comp === 'rock' && choice === 'paper' ||
        comp === 'scissor' && choice === 'rock' ||
        comp === 'paper' && choice === 'scissor'
    ) {
        allScore.yScore += 100;
        allScore.lastWinner = "You Win"
    }
    else {
        allScore.cScore += 100;
        allScore.lastWinner = "Computer Win"
    }
    //update the UI and LocalStorage
    initializeScore();
    localStorage.setItem("allScore", JSON.stringify(allScore))
}

//function to manage autoplay
const autoPlayFunction = () => {
    if (!isAutoPlaying) {
        isAutoPlaying = true;

        autoPlayInterval = setInterval(() => {
            check(item[Math.floor(Math.random() * 3)])
        }, 1000);
        //disable the options to prevent the user from clicking while autoplay running
        optionBtns.forEach(btn => btn.disabled = true)
    }
}
//function to manage stop PLay
const stopAutoPlayFunction = () => {
    clearInterval(autoPlayInterval)
    isAutoPlaying = false;
    //enable the options for user to interact with game when autoplay stops
    optionBtns.forEach(btn => btn.disabled = false)
}

//event listeners to mange btns
autoPlayBtn.addEventListener("click", autoPlayFunction)
stopBtn.addEventListener("click", stopAutoPlayFunction)
resetBtn.addEventListener("click", () => {
    //Resetting the score to default
    allScore = {
        lastWinner: "someone",
        yScore: 100,
        cScore: 100,
        tScore: 100
    }

    // update the revered score into localstorage and initialize the UI
    localStorage.setItem("allScore", JSON.stringify(allScore))
    //if the autoplay is working then stope it when reset clicks
    stopAutoPlayFunction();
    initializeScore();

})


//key management for R P S Keys

document.addEventListener("keydown", (e) => {
    let keys = [
        e.key == 'r',
        e.key == 'p',
        e.key == 's',
        e.key == 'R',
        e.key == 'P',
        e.key == 'S',
    ]
    if (keys[0] || keys[3]) {
        check("rock")
    }
    else if (keys[1] || keys[4]) {

        check("paper")
    }
    else if (keys[2] || keys[5]) {

        check("scissor")
    }
})