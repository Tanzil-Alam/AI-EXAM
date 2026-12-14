const passageInput = document.getElementById("passageInput");
const wordCount = document.getElementById("wordCount");

passageInput.addEventListener("input", () => {
    const text = passageInput.value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    wordCount.textContent = words + (words === 1 ? " word" : " words");
});