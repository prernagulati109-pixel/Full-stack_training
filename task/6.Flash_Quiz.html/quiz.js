const questions = [
    {
        question: "Which language runs in browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: ["Color Style Sheets", "Cascading Style Sheets", "Creative Style System", "Computer Style Sheet"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which method converts JSON to object?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.toObject()"],
        answer: "JSON.parse()"
    },
    {
        question: "Which keyword declares block-scoped variable?",
        options: ["var", "let", "const", "both let and const"],
        answer: "both let and const"
    },
    {
        question: "Which array method creates new array?",
        options: ["forEach()", "map()", "filter()", "push()"],
        answer: "map()"
    },
    {
    question: "Which HTML tag is used to insert an image?",
    options: ["<img>", "<image>", "<src>", "<pic>"],
    answer: "<img>"
},
{
    question: "Which CSS property changes text color?",
    options: ["font-color", "text-color", "color", "background-color"],
    answer: "color"
},
{
    question: "Which symbol is used for single-line comment in JavaScript?",
    options: ["//", "/* */", "#", "<!-- -->"],
    answer: "//"
},
{
    question: "Which method adds an element at the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()"
},
{
    question: "Which function is used to print in browser console?",
    options: ["print()", "console.log()", "echo()", "document.write()"],
    answer: "console.log()"
},
{
    question: "Which event occurs when a user clicks an element?",
    options: ["onhover", "onclick", "onchange", "onsubmit"],
    answer: "onclick"
},
{
    question: "Which operator is used for strict equality?",
    options: ["==", "=", "===", "!="],
    answer: "==="
},
{
    question: "Which method removes last element from an array?",
    options: ["pop()", "shift()", "splice()", "remove()"],
    answer: "pop()"
},
{
    question: "Which keyword is used to define a function?",
    options: ["func", "function", "define", "method"],
    answer: "function"
},
{
    question: "Which HTML attribute is used for styling?",
    options: ["style", "css", "class", "design"],
    answer: "style"
},
{
    question: "Which loop runs at least once?",
    options: ["for", "while", "do...while", "forEach"],
    answer: "do...while"
},
{
    question: "Which method converts object to JSON string?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.object()", "JSON.toString()"],
    answer: "JSON.stringify()"
},
{
    question: "Which array method filters elements based on condition?",
    options: ["map()", "filter()", "reduce()", "forEach()"],
    answer: "filter()"
},
{
    question: "Which keyword stops a loop?",
    options: ["stop", "exit", "break", "return"],
    answer: "break"
},
{
    question: "Which property gets element by ID?",
    options: ["getElementById()", "querySelectorAll()", "getElementsByClass()", "getById()"],
    answer: "getElementById()"
}
];

let shuffledQuestions = [];
let currentIndex = 0;
let score = 0;
let correct = 0;
let wrong = 0;
let unanswered = 0;
let timer;
let timeLeft = 10;

// Elements
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const timerEl = document.getElementById("timer");
const progressEl = document.getElementById("progress");
const resultText = document.getElementById("resultText");

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", startQuiz);

function startQuiz() {
    shuffledQuestions = questions.sort(() => Math.random() - 0.5);
    currentIndex = 0;
    score = 0;
    correct = 0;
    wrong = 0;
    unanswered = 0;

    startBtn.classList.add("hide");
    resultBox.classList.add("hide");
    quizBox.classList.remove("hide");

    loadQuestion();
}

function loadQuestion() {
    resetState();
    if (currentIndex >= shuffledQuestions.length) {
        showResult();
        return;
    }

    const currentQuestion = shuffledQuestions[currentIndex];

    progressEl.innerText = `Question ${currentIndex + 1} of ${shuffledQuestions.length}`;
    questionEl.innerText = currentQuestion.question;

    const shuffledOptions = currentQuestion.options.sort(() => Math.random() - 0.5);

    shuffledOptions.forEach(option => {
        const button = document.createElement("button");
        button.innerText = option;
        button.addEventListener("click", () => {
            checkAnswer(option, handleResult);
        });
        optionsEl.appendChild(button);
    });

    startTimer();
}

function startTimer() {
    timeLeft = 10;
    timerEl.innerText = `Time: ${timeLeft}`;

    timer = setInterval(() => {
        timeLeft--;
        timerEl.innerText = `Time: ${timeLeft}`;

        if (timeLeft === 0) {
            clearInterval(timer);
            checkAnswer(null, handleResult);
        }
    }, 1000);
}

function checkAnswer(selected, callback) {
    clearInterval(timer);

    const correctAnswer = shuffledQuestions[currentIndex].answer;

    if (selected === null) {
        unanswered++;
        callback("timeout");
    } else if (selected === correctAnswer) {
        score++;
        correct++;
        callback("correct");
    } else {
        wrong++;
        callback("wrong");
    }
}

function handleResult(status) {
    const buttons = optionsEl.querySelectorAll("button");

    buttons.forEach(btn => {
        btn.disabled = true;

        if (btn.innerText === shuffledQuestions[currentIndex].answer) {
            btn.classList.add("correct");
        } else if (status === "wrong" && btn.innerText !== shuffledQuestions[currentIndex].answer) {
            btn.classList.add("wrong");
        }
    });

    if (status === "timeout") {
        feedbackEl.innerText = "Time's Up!";
    } else if (status === "correct") {
        feedbackEl.innerText = "Correct!";
    } else {
        feedbackEl.innerText = "Wrong!";
    }

    setTimeout(() => {
        currentIndex++;
        loadQuestion();
    }, 2000);
}

function resetState() {
    feedbackEl.innerText = "";
    optionsEl.innerHTML = "";
}

function showResult() {
    quizBox.classList.add("hide");
    resultBox.classList.remove("hide");

    resultText.innerHTML = `
        Score: ${score} / ${shuffledQuestions.length} <br>
        Correct: ${correct} <br>
        Wrong: ${wrong} <br>
        Unanswered: ${unanswered}
    `;
}
