const GEMINI_API_KEY = window.GEMINI_API_KEY || "";
const passageInput = document.getElementById("passageInput");
const wordCount = document.getElementById("wordCount");
const statusMsg = document.getElementById("statusMsg");
const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const subTitle = document.getElementById("subTitle");
const qCount = document.getElementById("qCount");
const qDiff = document.getElementById("qDiff");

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
    clearBtn.classList.toggle("hidden", viewName !== "setup");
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

function normalizeQuestions(raw, count) {
    const list = Array.isArray(raw) ? raw.slice(0, count) : [];
    return list.map((item, idx) => {
        const opts = Array.isArray(item && item.options) ? item.options.slice(0, 4).map(String) : [];
        while (opts.length < 4) {
            opts.push("Option " + (opts.length + 1));
        }
        const ans = Number.isInteger(item && item.answer) && item.answer >= 0 && item.answer <= 3
            ? item.answer
            : 0;
        return {
            question: String((item && item.question) || ("Question " + (idx + 1))),
            options: opts,
            answer: ans
        };
    });
}

async function fetchMCQs(passage, count, difficulty) {
    const prompt =
        "Create exactly " +
        count +
        " " +
        difficulty +
        " multiple-choice questions based only on this passage. Return valid JSON only with this shape: " +
        '[{"question":"...","options":["...","...","...","..."],"answer":0}] where answer is 0..3.\n\nPassage:\n' +
        passage;

    const payload = JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            temperature: 0.3,
            responseMimeType: "application/json"
        }
    });

    const models = ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite"];
    let lastError = "Could not generate questions.";

    for (let i = 0; i < models.length; i++) {
        const model = models[i];
        const url =
            "https://generativelanguage.googleapis.com/v1beta/models/" +
            model +
            ":generateContent?key=" +
            encodeURIComponent(GEMINI_API_KEY);

        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: payload
        });

        if (!res.ok) {
            lastError = "API error (" + res.status + ") on " + model + ".";
            if (res.status === 404 && i < models.length - 1) {
                continue;
            }
            throw new Error(lastError);
        }

        const data = await res.json();
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        const clean = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "").trim();
        const parsed = JSON.parse(clean);
        const items = normalizeQuestions(Array.isArray(parsed) ? parsed : parsed?.questions, count);

        if (!items.length) {
            throw new Error("Invalid question format returned.");
        }
        return items;
    }

    throw new Error(lastError);
}

passageInput.addEventListener("input", () => {
    const text = passageInput.value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    wordCount.textContent = words + (words === 1 ? " word" : " words");
    statusMsg.textContent = "";
});

clearBtn.addEventListener("click", () => {
    passageInput.value = "";
    wordCount.textContent = "0 words";
    statusMsg.textContent = "";
    passageInput.focus();
});

generateBtn.addEventListener("click", async () => {
    const text = passageInput.value.trim();
    if (!text) {
        statusMsg.textContent = "Please enter a passage first.";
        return;
    }
    const key = String(GEMINI_API_KEY || "").trim();
    if (!key || key === "YOUR_API_KEY_HERE") {
        statusMsg.textContent = "Set GEMINI_API_KEY in script.js to test.";
        return;
    }

    statusMsg.textContent = "";
    subTitle.textContent = "Generating MCQs...";
    showView("loading");

    try {
        questions = await fetchMCQs(text, Number(qCount.value), qDiff.value);
        currentIndex = 0;
        answers = {};
        subTitle.textContent = "Active MCQ Assessment";
        showView("exam");
        renderQuestion();
    } catch (err) {
        subTitle.textContent = "Passage to MCQ";
        showView("setup");
        statusMsg.textContent = err.message || "Could not generate questions.";
    }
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

showView("setup");