
/* ======================================
   FOOTBALL HISTORY QUIZ
   GAME JAVASCRIPT
====================================== */

const questionBank = {
    easy: [
        {
            question: "Which country won the first FIFA World Cup in 1930?",
            answers: ["Brazil", "Uruguay", "Italy", "Germany"],
            correct: "Uruguay"
        },
        {
            question: "Which player is famously known as King of Football?",
            answers: ["Cristiano Ronaldo", "Lionel Messi", "Pelé", "Neymar"],
            correct: "Pelé"
        },
        {
            question: "Which country has won the most men's FIFA World Cups?",
            answers: ["Argentina", "Germany", "Brazil", "France"],
            correct: "Brazil"
        },
        {
            question: "Which country hosted the 2010 FIFA World Cup?",
            answers: ["Kenya", "Egypt", "South Africa", "Nigeria"],
            correct: "South Africa"
        },
        {
            question: "What sport is played at the FIFA World Cup?",
            answers: ["Basketball", "Football", "Rugby", "Tennis"],
            correct: "Football"
        },
        {
            question: "What is the nickname of Manchester United?",
            answers: ["The Blues", "The Gunners", "The Red Devils", "The Reds"],
            correct: "The Red Devils"
        },
        {
            question: "Which country won the 2022 FIFA World Cup?",
            answers: ["France", "Brazil", "Argentina", "Portugal"],
            correct: "Argentina"
        },
        {
            question: "Which player is famous for the Hand of God goal?",
            answers: ["Pelé", "Diego Maradona", "Zinedine Zidane", "Ronaldo Nazário"],
            correct: "Diego Maradona"
        }
    ],

    medium: [
        {
            question: "Who scored the winning goal in the 2010 World Cup final?",
            answers: ["David Villa", "Fernando Torres", "Andrés Iniesta", "Xavi"],
            correct: "Andrés Iniesta"
        },
        {
            question: "Which club won the first European Cup in 1956?",
            answers: ["AC Milan", "Real Madrid", "Liverpool", "Ajax"],
            correct: "Real Madrid"
        },
        {
            question: "Which African country first reached the World Cup quarter-finals in 1990?",
            answers: ["Nigeria", "Cameroon", "Ghana", "Senegal"],
            correct: "Cameroon"
        },
        {
            question: "Who hosted the 1998 FIFA World Cup?",
            answers: ["Germany", "Spain", "France", "Italy"],
            correct: "France"
        },
        {
            question: "Which team won the UEFA Champions League in 2005 after the famous Istanbul final?",
            answers: ["AC Milan", "Chelsea", "Liverpool", "Barcelona"],
            correct: "Liverpool"
        },
        {
            question: "Who scored the fastest goal in World Cup history?",
            answers: ["Hakan Şükür", "Ronaldo", "Miroslav Klose", "Pelé"],
            correct: "Hakan Şükür"
        },
        {
            question: "Which country won the 1998 FIFA World Cup?",
            answers: ["Brazil", "France", "Italy", "Argentina"],
            correct: "France"
        },
        {
            question: "Which club is known as the Old Lady?",
            answers: ["Juventus", "Real Madrid", "Bayern Munich", "Arsenal"],
            correct: "Juventus"
        }
    ],

    hard: [
        {
            question: "Who won the first Ballon d'Or in 1956?",
            answers: ["Alfredo Di Stéfano", "Stanley Matthews", "Raymond Kopa", "Ferenc Puskás"],
            correct: "Stanley Matthews"
        },
        {
            question: "Which nation won the 1966 FIFA World Cup?",
            answers: ["West Germany", "Brazil", "England", "Italy"],
            correct: "England"
        },
        {
            question: "Which club won the first UEFA Champions League under its current name in 1993?",
            answers: ["AC Milan", "Barcelona", "Marseille", "Ajax"],
            correct: "Marseille"
        },
        {
            question: "Who was the first African player to win the Ballon d'Or?",
            answers: ["Samuel Eto'o", "George Weah", "Didier Drogba", "Roger Milla"],
            correct: "George Weah"
        },
        {
            question: "Which nation lost the 1954 World Cup final despite being unbeaten for years before the match?",
            answers: ["Hungary", "Brazil", "Uruguay", "Austria"],
            correct: "Hungary"
        },
        {
            question: "Which goalkeeper won the Ballon d'Or in 1963?",
            answers: ["Gordon Banks", "Lev Yashin", "Dino Zoff", "Sepp Maier"],
            correct: "Lev Yashin"
        },
        {
            question: "Which country won the first UEFA European Championship in 1960?",
            answers: ["Spain", "Italy", "Soviet Union", "Yugoslavia"],
            correct: "Soviet Union"
        },
        {
            question: "Which club completed the treble of Premier League, FA Cup and Champions League in 1999?",
            answers: ["Arsenal", "Manchester United", "Chelsea", "Liverpool"],
            correct: "Manchester United"
        }
    ]
};

/* ======================================
   GAME VARIABLES
====================================== */

let questions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval = null;
let gameActive = false;
let playerName = "Player";
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const questionNumberElement = document.getElementById("question-number");
const progressElement = document.getElementById("progress");
const nextButton = document.getElementById("next-btn");
const resultElement = document.getElementById("result");

/* ======================================
   START GAME
====================================== */

function startGame() {
    if (!questionElement) return;

    clearInterval(timerInterval);

    const difficulty = document.getElementById("difficulty").value;

    questions = [...questionBank[difficulty]];

    // Randomize question order
    questions.sort(() => Math.random() - 0.5);

    currentQuestion = 0;
    score = 0;
    timeLeft = 15;
    gameActive = true;
    answered = false;

    playerName = prompt("Enter your player name:") || "Player";
    playerName = playerName.trim() || "Player";

    resultElement.style.display = "none";

    nextButton.disabled = true;
    nextButton.textContent = "Next Question ➜";

    showQuestion();
}

/* ======================================
   DISPLAY QUESTION
====================================== */

function showQuestion() {
    if (!gameActive) return;

    clearInterval(timerInterval);

    answered = false;
    timeLeft = 15;

    const questionData = questions[currentQuestion];

    questionElement.textContent = questionData.question;

    questionNumberElement.textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    scoreElement.textContent = `⭐ Score: ${score}`;

    timerElement.textContent = `⏱ ${timeLeft}`;

    progressElement.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    answersElement.innerHTML = "";
    feedbackElement.textContent = "";

    nextButton.disabled = true;

    questionData.answers.forEach(answer => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(answer, button);
        });

        answersElement.appendChild(button);
    });

    startTimer();
}

/* ======================================
   TIMER
====================================== */

function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        if (!gameActive || answered) {
            clearInterval(timerInterval);
            return;
        }

        timeLeft--;

        timerElement.textContent = `⏱ ${timeLeft}`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeOut();
        }

    }, 1000);
}

/* ======================================
   CHECK ANSWER
====================================== */

function checkAnswer(selectedAnswer, selectedButton) {
    if (!gameActive || answered) return;

    answered = true;

    clearInterval(timerInterval);

    const correctAnswer = questions[currentQuestion].correct;
    const allButtons = answersElement.querySelectorAll(".answer-btn");

    allButtons.forEach(button => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (selectedAnswer === correctAnswer) {
        score += 10;

        feedbackElement.textContent = "🎉 Correct! +10 points";
        feedbackElement.style.color = "#43d17b";
    } else {
        selectedButton.classList.add("wrong");

        feedbackElement.textContent =
            `❌ Wrong! Correct answer: ${correctAnswer}`;

        feedbackElement.style.color = "#ff6b6b";
    }

    scoreElement.textContent = `⭐ Score: ${score}`;

    nextButton.disabled = false;
}

/* ======================================
   TIME OUT
====================================== */

function timeOut() {
    if (!gameActive || answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].correct;

    const allButtons = answersElement.querySelectorAll(".answer-btn");

    allButtons.forEach(button => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });

    feedbackElement.textContent =
        `⏰ Time is up! Answer: ${correctAnswer}`;

    feedbackElement.style.color = "#ffbd59";

    nextButton.disabled = false;
}

/* ======================================
   NEXT QUESTION
====================================== */

function nextQuestion() {
    if (!gameActive || !answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        endGame();
    }
}

/* ======================================
   END GAME
====================================== */

function endGame() {
    gameActive = false;

    clearInterval(timerInterval);

    questionElement.textContent = "🏆 Quiz Completed!";

    answersElement.innerHTML = "";

    feedbackElement.textContent = "";

    nextButton.disabled = true;
    nextButton.style.display = "none";

    progressElement.style.width = "100%";

    resultElement.style.display = "block";

    resultElement.innerHTML = `
        <h2>🎉 Congratulations, ${escapeHTML(playerName)}!</h2>
        <p>You completed the Football History Quiz.</p>
        <p>⭐ Your final score: <strong>${score}</strong></p>
        <p>📝 Questions answered: ${questions.length}</p>
        <button class="btn" onclick="restartGame()">Play Again ⚽</button>
        <a class="btn btn-outline" href="leaderboard.html">View Leaderboard 🏆</a>
    `;

    saveScore(playerName, score);
}

/* ======================================
   RESTART
====================================== */

function restartGame() {
    nextButton.style.display = "inline-block";
    startGame();
}

/* ======================================
   LEADERBOARD STORAGE
====================================== */

function saveScore(name, newScore) {
    let leaderboard = JSON.parse(
        localStorage.getItem("footballLeaderboard") || "[]"
    );

    leaderboard.push({
        name: name,
        score: newScore,
        date: new Date().toLocaleDateString()
    });

    leaderboard.sort((a, b) => b.score - a.score);

    // Keep the top 50 results
    leaderboard = leaderboard.slice(0, 50);

    localStorage.setItem(
        "footballLeaderboard",
        JSON.stringify(leaderboard)
    );
}

/* ======================================
   DISPLAY LEADERBOARD
====================================== */

function displayLeaderboard() {
    const leaderboardBody = document.getElementById("leaderboard-body");

    if (!leaderboardBody) return;

    const leaderboard = JSON.parse(
        localStorage.getItem("footballLeaderboard") || "[]"
    );

    leaderboardBody.innerHTML = "";

    if (leaderboard.length === 0) {
        leaderboardBody.innerHTML = `
            <tr>
                <td colspan="3">No scores yet. Play the quiz first!</td>
            </tr>
        `;
        return;
    }

    leaderboard.forEach((player, index) => {
        const row = document.createElement("tr");

        const rank = index + 1;

        let medal = "";

        if (rank === 1) medal = "🥇";
        else if (rank === 2) medal = "🥈";
        else if (rank === 3) medal = "🥉";

        row.innerHTML = `
            <td>${medal || rank}</td>
            <td>${escapeHTML(player.name)}<br>
                <small>${escapeHTML(player.date || "")}</small>
            </td>
            <td>${Number(player.score) || 0}</td>
        `;

        leaderboardBody.appendChild(row);
    });
}

/* ======================================
   RESET LEADERBOARD
====================================== */

function clearLeaderboard() {
    const confirmReset = confirm(
        "Are you sure you want to delete all leaderboard scores?"
    );

    if (confirmReset) {
        localStorage.removeItem("footballLeaderboard");
        displayLeaderboard();
    }
}

/* ======================================
   SAFE HTML TEXT
====================================== */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

/* ======================================
   INITIALIZATION
====================================== */

displayLeaderboard();
