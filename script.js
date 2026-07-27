let questions = [
  {
    question: "Which fighter jet is known as the first operational stealth aircraft?",
    choices: ["F-117 Nighthawk", "F-15 Eagle", "F-4 Phantom"],
    answer: "F-117 Nighthawk"
  },
  {
    question: "What does the 'F' in F-22 Raptor stand for?",
    choices: ["Fighter", "Fast", "Foxtrot"],
    answer: "Fighter"
  },
  {
    question: "Which engine technology allows the F-35 to perform short takeoff and vertical landing (STOVL)?",
    choices: ["Lift fan system", "Afterburner reversal", "Dual turbojets"],
    answer: "Lift fan system"
  },
  {
    question: "The Su-27 Flanker was developed by which country?",
    choices: ["Soviet Union", "China", "United States"],
    answer: "Soviet Union"
  },
  {
    question: "What is the primary advantage of thrust vectoring, used in jets like the Su-35?",
    choices: ["Improved maneuverability", "Reduced radar signature", "Higher top speed"],
    answer: "Improved maneuverability"
  },
  {
    question: "Which fighter jet is commonly associated with the term 'dogfighting icon' of the Vietnam War?",
    choices: ["F-4 Phantom II", "F-22 Raptor", "F-35 Lightning II"],
    answer: "F-4 Phantom II"
  },
  {
    question: "What does 'AESA' radar stand for, a key feature in modern jets like the F-15EX?",
    choices: ["Active Electronically Scanned Array", "Automated Enemy Signal Analyzer", "Aerial Electronic Surveillance Array"],
    answer: "Active Electronically Scanned Array"
  },
  {
    question: "Which jet is widely regarded as China's first domestically developed fifth-generation stealth fighter?",
    choices: ["J-20", "J-10", "JF-17"],
    answer: "J-20"
  }
];

let scoreDisplayEl = document.getElementById("score-display");
let currentQuestion = 0;
let score = 0;
let questionEl = document.getElementById("question");
let choicesDiv = document.getElementById("choices");
let restartbtn = document.getElementById("restart-btn");
let timerDisplayEl = document.getElementById("timer-display");
let quizCard = document.querySelector(".quiz-card");
let timeLeft = 5;
let timerInterval;

function startTimer() {
  timeLeft = 10;
  timerDisplayEl.innerText = "Time: " + timeLeft;

  timerInterval = setInterval(function () {
    timeLeft--;
    timerDisplayEl.innerText = "Time: " + timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerDisplayEl.innerText = "Time's up!";
      quizCard.classList.remove("flash");
      quizCard.classList.add("flash");
      setTimeout(function () {
        checkAnswer(null);
      }, 1000);
    }
  }, 1000);
}

function renderQuestion() {
  questionEl.innerText = questions[currentQuestion].question;
  choicesDiv.innerHTML = "";

  for (let i = 0; i < questions[currentQuestion].choices.length; i++) {
    let choice = questions[currentQuestion].choices[i];
    let btn = document.createElement("button");
    btn.innerHTML = choice;
    btn.onclick = function () {
      checkAnswer(choice);
    };
    choicesDiv.appendChild(btn);
  }

  startTimer();
}

function checkAnswer(choice) {
  clearInterval(timerInterval);

  if (choice === questions[currentQuestion].answer) {
    score++;
  }
  currentQuestion++;

  if (currentQuestion < questions.length) {
    renderQuestion();
    scoreDisplayEl.innerText = "Score: " + score + " | Questions: " + (currentQuestion + 1) + "/" + questions.length;
  } else {
    let highScore = localStorage.getItem("highScore");

    if (highScore === null || score > Number(highScore)) {
      localStorage.setItem("highScore", score);
      highScore = score;
    }

    questionEl.innerText = "Quiz complete! Your score: " + score + " / " + questions.length;
    choicesDiv.innerHTML = "";
    scoreDisplayEl.innerText = "High score: " + highScore;
    timerDisplayEl.innerText = "";
    restartbtn.style.display = "inline-block";
  }
}

restartbtn.onclick = function () {
  currentQuestion = 0;
  score = 0;
  restartbtn.style.display = "none";
  renderQuestion();
  scoreDisplayEl.innerText = "Score: " + score + " | Questions: 1/" + questions.length;
};

renderQuestion();