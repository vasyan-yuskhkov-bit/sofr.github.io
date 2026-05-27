const questions = [
  {
    question: "Есть температура?",
    answers: ["Да", "Нет"]
  },

  {
    question: "Есть кашель?",
    answers: ["Да", "Нет"]
  }
];

let current = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");

function renderQuestion() {

  const q = questions[current];

  questionEl.innerHTML = `<h2>${q.question}</h2>`;

  answersEl.innerHTML = "";

  q.answers.forEach(answer => {

    const btn = document.createElement("button");

    btn.innerText = answer;

    answersEl.appendChild(btn);
  });
}

renderQuestion();