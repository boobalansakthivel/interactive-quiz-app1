const quizData = [
  {
    "question": "HTML stands for?",
    "options": [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlink Markup",
      "None"
    ],
    "answer": 0
  },
  {
    "question": "Which language is used for styling?",
    "options": [
      "HTML",
      "CSS",
      "Java",
      "Python"
    ],
    "answer": 1
  },
  {
    "question": "JavaScript is used for?",
    "options": [
      "Styling",
      "Structure",
      "Interactivity",
      "Database"
    ],
    "answer": 2
  },
  {
    "question": "Which tag is used for paragraph?",
    "options": [
      "<div>",
      "<p>",
      "<span>",
      "<h1>"
    ],
    "answer": 1
  },
  {
    "question": "CSS stands for?",
    "options": [
      "Creative Style Sheet",
      "Cascading Style Sheets",
      "Computer Style Sheet",
      "Colorful Style Sheet"
    ],
    "answer": 1
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");
const restartBtn = document.getElementById("restart");

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.textContent = q.question;

    options.forEach((btn, index) => {
        btn.textContent = q.options[index];
        btn.className = "option";
        btn.onclick = () => checkAnswer(index);
    });

    progressEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
}

function checkAnswer(selected) {
    const correct = quizData[currentQuestion].answer;

    if (selected === correct) {
        score++;
        options[selected].classList.add("correct");
    } else {
        options[selected].classList.add("wrong");
        options[correct].classList.add("correct");
    }

    scoreEl.textContent = `Score: ${score}`;

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            questionEl.textContent = "Quiz Completed 🎉";
            progressEl.textContent = `Final Score: ${score} / ${quizData.length}`;
        }
    }, 800);
}

restartBtn.onclick = () => {
    currentQuestion = 0;
    score = 0;
    scoreEl.textContent = "Score: 0";
    loadQuestion();
};

loadQuestion();