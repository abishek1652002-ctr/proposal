const statusText = document.getElementById("status");
const progress = document.getElementById("progress");

const loadingScreen =
    document.getElementById("loadingScreen");

const resultScreen =
    document.getElementById("resultScreen");


const messages = [
    "Initializing scanner...",
    "Reading image...",
    "Analyzing pixels...",
    "Detecting subject...",
    "Running AI analysis...",
    "Checking balance...",
    "Calculating gravity...",
    "Analysis complete!"
];


let currentProgress = 0;
let messageIndex = 0;


// Change messages

const messageTimer = setInterval(() => {

    if (messageIndex < messages.length) {

        statusText.textContent =
            messages[messageIndex];

        messageIndex++;

    }

}, 700);


// Progress bar

const progressTimer = setInterval(() => {

    currentProgress += 5;

    progress.style.width =
        currentProgress + "%";


    if (currentProgress >= 100) {

        clearInterval(progressTimer);

        clearInterval(messageTimer);

        setTimeout(showResult, 500);
    }

}, 150);


function showResult() {

    loadingScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

}


function showMessage() {

    alert(
        "🌸 U HAVE SUCCESSFULLY BECOME MINE🌸"
    );

}