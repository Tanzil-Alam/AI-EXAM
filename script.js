const passageInput = document.getElementById("passageInput");
const wordCount = document.getElementById("wordCount");
const statusMsg = document.getElementById("statusMsg");
const generateBtn = document.getElementById("generateBtn");
const subTitle = document.getElementById("subTitle");

const setupView = document.getElementById("setupView");
const loadingView = document.getElementById("loadingView");

function showView(viewName) {
    setupView.classList.toggle("hidden", viewName !== "setup");
    loadingView.classList.toggle("hidden", viewName !== "loading");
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
});