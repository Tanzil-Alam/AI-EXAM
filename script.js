const passageInput = document.getElementById("passageInput");
const wordCount = document.getElementById("wordCount");
const statusMsg = document.getElementById("statusMsg");
const generateBtn = document.getElementById("generateBtn");
const subTitle = document.getElementById("subTitle");

const setupView = document.getElementById("setupView");
const loadingView = document.getElementById("loadingView");
const examView = document.getElementById("examView");
const resultView = document.getElementById("resultView");

const qProgress = document.getElementById("qProgress");
const answeredCount = document.getElementById("answeredCount");
const progressBar = document.getElementById("progressBar");
const questionText = document.getElementById("questionText");
const optionsBox = document.getElementById("optionsBox");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const scorePercent = document.getElementById("scorePercent");
const scoreText = document.getElementById("scoreText");
const reviewList = document.getElementById("reviewList");
const retakeBtn = document.getElementById("retakeBtn");
const newBtn = document.getElementById("newBtn");

let questions = [];
let currentIndex = 0;
let answers = {};

function showView(viewName) {
    setupView.classList.toggle("hidden", viewName !== "setup");
    loadingView.classList.toggle("hidden", viewName !== "loading");
    examView.classList.toggle("hidden", viewName !== "exam");
    resultView.classList.toggle("hidden", viewName !== "result");
}

function renderQuestion() {
    const item = questions[currentIndex];
    const total = questions.length;
    qProgress.textContent = "QUESTION " + (currentIndex + 1) + " OF " + total;
    answeredCount.textContent = Object.keys(answers).length + " answered";
    progressBar.style.width = ((currentIndex + 1) / total) * 100 + "%";

    questionText.textContent = item.question;
    optionsBox.innerHTML = "";

    const keys = ["A", "B", "C", "D"];
    item.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn" + (answers[currentIndex] === idx ? " selected" : "");
        btn.innerHTML = '<span class="option-key">' + keys[idx] + "</span><span>" + opt + "</span>";
        btn.addEventListener("click", () => {
            answers[currentIndex] = idx;
            renderQuestion();
        });
        optionsBox.appendChild(btn);
    });

    prevBtn.disabled = currentIndex === 0;
    nextBtn.textContent = currentIndex === total - 1 ? "Finish Exam" : "Next Question";
}

function showResults() {
    let score = 0;
    reviewList.innerHTML = "";

    questions.forEach((item, idx) => {
        const picked = answers[idx];
        const isCorrect = picked === item.answer;
        if (isCorrect) score += 1;

        const div = document.createElement("div");
        div.className = "review-item " + (isCorrect ? "correct" : "wrong");

        const userText = picked !== undefined ? item.options[picked] : "Not answered";
        const rightText = item.options[item.answer];

        div.innerHTML =
            '<div class="review-q">' + (idx + 1) + ". " + item.question + "</div>" +
            '<div class="review-ans">Your answer: ' + userText + (isCorrect ? "" : " | Correct: " + rightText) + "</div>";
        reviewList.appendChild(div);
    });

    const pct = Math.round((score / questions.length) * 100);
    scorePercent.textContent = pct + "%";
    scoreText.textContent = "Score: " + score + " / " + questions.length;
    subTitle.textContent = "Assessment Results";
    showView("result");
}

passageInput.addEventListener("input", () => {
    const text = passageInput.value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    wordCount.textContent = words + (words === 1 ? " word" : " words");
    statusMsg.textContent = "";
});

generateBtn.addEventListener("click", () => {
    const text = passageInput.value.trim();
    if (!text) {
        statusMsg.textContent = "Please enter a passage first.";
        return;
    }
    statusMsg.textContent = "";
    subTitle.textContent = "Generating MCQs...";
    showView("loading");

    setTimeout(() => {
        questions = [
            {
                question: "What is the main focus of the passage you provided?",
                options: [
                    "Key concepts from the source text",
                    "Unrelated external history",
                    "Software license terms",
                    "Weather forecasts"
                ],
                answer: 0
            }
        ];
        currentIndex = 0;
        answers = {};
        subTitle.textContent = "Active MCQ Assessment";
        showView("exam");
        renderQuestion();
    }, 500);
});

prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex -= 1;
        renderQuestion();
    }
});

nextBtn.addEventListener("click", () => {
    if (currentIndex < questions.length - 1) {
        currentIndex += 1;
        renderQuestion();
    } else {
        showResults();
    }
});

retakeBtn.addEventListener("click", () => {
    currentIndex = 0;
    answers = {};
    subTitle.textContent = "Active MCQ Assessment";
    showView("exam");
    renderQuestion();
});

newBtn.addEventListener("click", () => {
    subTitle.textContent = "Passage to MCQ";
    showView("setup");
});