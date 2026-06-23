/ EDIT OR ADD YOUR QUESTIONS & ANSWERS IN THIS DATA OBJECT BEFORE YOU PUBLISH
const allQuizzes = {
    "Physics": [
        { q: "What is the unit of resistance?", options: ["Ohm", "Volt", "Ampere"], correct: 0 },
        { q: "What tool measures electric current?", options: ["Voltmeter", "Ammeter", "Barometer"], correct: 1 }
    ],
    "Chemistry": [
        { q: "What is the pH value of pure water?", options: ["5", "7", "9"], correct: 1 }
    ],
    "Biology": [
        { q: "Which cell organelle is the powerhouse?", options: ["Nucleus", "Mitochondria", "Ribosome"], correct: 1 }
    ],
    "Mathematics": [
        { q: "Solve: x^2 - 5x + 6 = 0", options: ["x=1 or 5", "x=2 or 3", "x=0 or 6"], correct: 1 }
    ]
};

// URL Parser to determine which subject layout to render
const urlParams = new URLSearchParams(window.location.search);
const activeSubject = urlParams.get('subject') || "Physics";
document.getElementById('quiz-title').innerText = activeSubject + " Quiz";

const targetQuestions = allQuizzes[activeSubject] || [];
const container = document.getElementById('quiz-load-zone');

// Build UI Question elements
targetQuestions.forEach((item, qIdx) => {
    let choicesHTML = '';
    item.options.forEach((opt, oIdx) => {
        choicesHTML += `
            <label class="option-row">
                <input type="radio" name="question_${qIdx}" value="${oIdx}"> ${opt}
            </label>
        `;
    });
    
    container.innerHTML += `
        <div class="question-block">
            <p class="question-text"><strong>Q${qIdx + 1}: ${item.q}</strong></p>
            ${choicesHTML}
        </div>
    `;
});

function calculateScore() {
    let score = 0;
    targetQuestions.forEach((item, qIdx) => {
        const choice = document.querySelector(input[name="question_${qIdx}"]:checked);
        if (choice && parseInt(choice.value) === item.correct) {
            score++;
        }
    });
    alert(Your Current Score: ${score} / ${targetQuestions.length});
}

function submitAnswers() {
    alert("Your answers have been uploaded to the dashboard repository!");
    window.location.href = "index.html";
}