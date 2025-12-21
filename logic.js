 let userScore = 0;
let compScore = 0;
const WIN_SCORE = 15;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#result");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score"); 
const restartBtn = document.querySelector("#restart");
const userPreview = document.querySelector("#user-preview");
const compPreview = document.querySelector("#comp-preview");

const getImage = (choice) => {
  if (choice === "rock") return "rock2.png";
  if (choice === "paper") return "paper.png";
  if (choice === "scissors") return "scissor.jpg";
};

const genComChoice = () => {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * 3)];
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `🎉 You Win! your ${userChoice} beats ${compChoice}`;
    msg.className = "win";  
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `😢 You Lose! ${compChoice} beats your ${userChoice}`;
    msg.className = "lose";  
  }
  checkGameOver();
};

const playGame = (userChoice) => {
  const compChoice = genComChoice();
 
  choices.forEach(c => c.classList.remove("selected"));
  document.getElementById(userChoice).classList.add("selected");
 
  userPreview.src = getImage(userChoice);
  compPreview.src = getImage(compChoice);

  if (userChoice === compChoice) {
    msg.innerText = "🤝 It's a Draw!";
    msg.className = "draw"; 
  } else {
    let userWin = true;
    if (userChoice === "rock") userWin = compChoice !== "paper";
    else if (userChoice === "paper") userWin = compChoice !== "scissors";
    else if (userChoice === "scissors") userWin = compChoice !== "rock";
    
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});

const checkGameOver = () => {
  if (userScore === WIN_SCORE || compScore === WIN_SCORE) {
    msg.innerText = userScore === WIN_SCORE ? "🏆 CHAMPION! YOU WON!" : "💀 GAME OVER! COMPUTER WON!";
    choices.forEach(c => c.style.pointerEvents = "none");
    restartBtn.style.display = "block";
  }
};

restartBtn.addEventListener("click", () => {
  userScore = 0;
  compScore = 0;
  userScorePara.innerText = "0";
  compScorePara.innerText = "0";
  msg.innerText = "Make your move!";
  msg.className = "";  
  userPreview.src = "question.png";  
  compPreview.src = "question.png";
  choices.forEach(choice => {
    choice.style.pointerEvents = "auto";
    choice.classList.remove("selected");  
  });
  restartBtn.style.display = "none";
});