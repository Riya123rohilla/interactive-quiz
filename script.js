let questions = [];
let currentIndex = 0;
let score = 0;

const entryPage = document.getElementById("entryPage");
const quizPage = document.getElementById("quizPage");
const resultPage = document.getElementById("resultPage");

const questionNumber = document.getElementById("questionNumber");
const questionBox = document.getElementById("question");
const optionsBox = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const finalScore = document.getElementById("finalScore");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

startBtn.addEventListener("click", () => {
  entryPage.classList.add("hidden");
  quizPage.classList.remove("hidden");
  
  loadQuestions();
});

const shuffleQuestions = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
};

const loadQuestions = () => {
  fetch("questions.json")
    .then(res => res.json())
    .then(data => {
      questions = shuffleQuestions(data);
      showQuestion();
    })
    .catch(err => {
      questionBox.textContent = "Error loading questions!";
      console.error(err);
    });
};

const showQuestion = () => {
  nextBtn.disabled = true;
  
  const current = questions[currentIndex];
  
  questionNumber.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  
  questionBox.textContent = current.question;
  
  optionsBox.innerHTML = "";
  
  const questionType = current.type || "mcq";
  
  if (questionType === "mcq" || questionType === "truefalse") {
    current.options.forEach(option => {
      const btn = document.createElement("button");
      btn.textContent = option;
      btn.classList.add("option-btn");
      
      btn.addEventListener("click", () => checkAnswer(btn, current.answer));
      
      optionsBox.appendChild(btn);
    });
  } else if (questionType === "fillblank") {
    const inputBox = document.createElement("input");
    inputBox.type = "text";
    inputBox.placeholder = "Type your answer here...";
    inputBox.classList.add("fill-input");
    inputBox.id = "fillInput";
    
    const checkBtn = document.createElement("button");
    checkBtn.textContent = "Check Answer";
    checkBtn.classList.add("check-btn");
    
    const feedbackMsg = document.createElement("p");
    feedbackMsg.id = "feedback";
    feedbackMsg.classList.add("feedback");
    
    checkBtn.addEventListener("click", () => checkFillAnswer(inputBox, current.answer, feedbackMsg));
    
    optionsBox.appendChild(inputBox);
    optionsBox.appendChild(checkBtn);
    optionsBox.appendChild(feedbackMsg);
  } else if (questionType === "image") {
    const img = document.createElement("img");
    img.src = current.image;
    img.alt = "Question Image";
    img.classList.add("question-img");
    
    optionsBox.appendChild(img);
    
    current.options.forEach(option => {
      const btn = document.createElement("button");
      btn.textContent = option;
      btn.classList.add("option-btn");
      
      btn.addEventListener("click", () => checkAnswer(btn, current.answer));
      
      optionsBox.appendChild(btn);
    });
  }
};

const checkAnswer = (selectedBtn, correctAnswer) => {
  const allButtons = document.querySelectorAll(".option-btn");
  
  allButtons.forEach(btn => {
    btn.disabled = true;
  });
  
  if (selectedBtn.textContent === correctAnswer) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("wrong");
    
    allButtons.forEach(btn => {
      if (btn.textContent === correctAnswer) {
        btn.classList.add("correct");
      }
    });
  }
  
  nextBtn.disabled = false;
};

const checkFillAnswer = (inputBox, correctAnswer, feedbackMsg) => {
  const userAnswer = inputBox.value.trim().toLowerCase();
  const correct = correctAnswer.toLowerCase();
  inputBox.disabled = true;
  const checkBtn = document.querySelector(".check-btn");
  checkBtn.disabled = true;
  
  if (userAnswer === correct) {
    feedbackMsg.textContent = "✓ Correct!";
    feedbackMsg.classList.add("correct-msg");
    score++;
  } else {
    feedbackMsg.textContent = `✗ Wrong! Correct answer: ${correctAnswer}`;
    feedbackMsg.classList.add("wrong-msg");
  }
  
  nextBtn.disabled = false;
};

nextBtn.addEventListener("click", () => {
  currentIndex++;
  
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

const showResult = () => {
  quizPage.classList.add("hidden");
  resultPage.classList.remove("hidden");
  
  finalScore.textContent = `Your Score: ${score} / ${questions.length}`;
};

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  
  resultPage.classList.add("hidden");
  entryPage.classList.remove("hidden");
});
