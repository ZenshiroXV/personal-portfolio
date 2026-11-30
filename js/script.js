
// PROJECT SEARCH AND FILTER

const searchInput = document.getElementById("project-search");
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".portfolio-project");
const noProjects = document.getElementById("no-projects");

let currentFilter = "all";

// Filter projects by category
filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = this.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        filterProjects();

    });

});


// Search projects by name
searchInput.addEventListener("input", function() {

    filterProjects();

});


// Display matching projects
function filterProjects() {

    const searchText = searchInput.value.toLowerCase();

    let visibleProjects = 0;

    projectCards.forEach(card => {

        const projectName = card.querySelector("h2").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = projectName.includes(searchText);
        const matchesFilter = currentFilter === "all" || category === currentFilter;

        if (matchesSearch && matchesFilter) {

            card.style.display = "block";
            visibleProjects++;

        } else {

            card.style.display = "none";

        }

    });

    noProjects.style.display = visibleProjects === 0 ? "block" : "none";

}

// REACTION TIME GAME

const gameBox = document.getElementById("game-box");
const startButton = document.getElementById("start-button");

const gameMessage = document.getElementById("game-message");
const gameInstructions = document.getElementById("game-instructions");

const reactionTime = document.getElementById("reaction-time");
const bestTime = document.getElementById("best-time");

let startTime;
let timer;
let gameStarted = false;
let bestScore = null;


// START GAME
startButton.addEventListener("click", function() {

    clearTimeout(timer);

    gameStarted = false;

    gameBox.className = "game-box";

    gameMessage.textContent = "Wait for green...";
    gameInstructions.textContent = "Get ready!";

    reactionTime.textContent = "-- ms";

    startButton.disabled = true;

    gameBox.classList.add("waiting");

    const randomDelay = Math.random() * 3000 + 2000;

    timer = setTimeout(function() {

        gameBox.classList.remove("waiting");
        gameBox.classList.add("go");

        gameMessage.textContent = "CLICK NOW!";
        gameInstructions.textContent = "Click the green area!";

        startTime = Date.now();
        gameStarted = true;

    }, randomDelay);

});


// CLICK GAME AREA
gameBox.addEventListener("click", function() {

    if (gameStarted) {

        const endTime = Date.now();

        const score = endTime - startTime;

        gameStarted = false;

        gameBox.className = "game-box";

        gameMessage.textContent = "Your reaction time: " + score + " ms";
        gameInstructions.textContent = "Press Start to try again.";

        reactionTime.textContent = score + " ms";

        if (bestScore === null || score < bestScore) {

            bestScore = score;
            bestTime.textContent = bestScore + " ms";

        }

        startButton.disabled = false;

    } else if (gameBox.classList.contains("waiting")) {

        clearTimeout(timer);

        gameBox.className = "game-box";

        gameMessage.textContent = "Too early!";
        gameInstructions.textContent = "Wait until the box turns green.";

        startButton.disabled = false;

    }

});
