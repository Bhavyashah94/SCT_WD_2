let timer;
let totalMilliseconds = 0;
let lapMilliseconds = 0;
let isRunning = false;
let lapCounter = 1;

const totalDisplay = document.getElementById("total");
const lapDisplay = document.getElementById("lapTime");
const toggleBtn = document.getElementById("toggle");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");
const themeToggle = document.getElementById("themeToggle");

function formatTime(ms) {
    let hrs = String(Math.floor(ms / 3600000)).padStart(2, '0');
    let mins = String(Math.floor((ms % 3600000) / 60000)).padStart(2, '0');
    let secs = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
    let milli = String(ms % 1000).padStart(3, '0');
    return `${hrs}:${mins}:${secs}.${milli}`;
}

function updateDisplay() {
    totalDisplay.textContent = formatTime(totalMilliseconds);
    lapDisplay.textContent = formatTime(lapMilliseconds);
}

function startTimer() {
    timer = setInterval(() => {
        totalMilliseconds += 10;
        lapMilliseconds += 10;
        updateDisplay();
    }, 10);
}

function stopTimer() {
    clearInterval(timer);
}

toggleBtn.addEventListener("click", () => {
    if (!isRunning) {
        startTimer();
        isRunning = true;
        toggleBtn.textContent = "Stop";
        toggleBtn.classList.add("running");
    } else {
        stopTimer();
        isRunning = false;
        toggleBtn.textContent = "Start";
        toggleBtn.classList.remove("running");
    }
});

resetBtn.addEventListener("click", () => {
    stopTimer();
    isRunning = false;
    totalMilliseconds = 0;
    lapMilliseconds = 0;
    lapCounter = 1;
    updateDisplay();
    toggleBtn.textContent = "Start";
    toggleBtn.classList.remove("running");
    laps.innerHTML = "";
});

lapBtn.addEventListener("click", () => {
    if (isRunning) {
        const li = document.createElement("li");
        li.innerHTML = `
      <span>${lapCounter++}</span>
      <span>${formatTime(lapMilliseconds)}</span>
      <span>${formatTime(totalMilliseconds)}</span>
    `;
        laps.prepend(li);
        lapMilliseconds = 0;
    }
});
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
} else {
    themeToggle.textContent = "🌙";
}
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    }
});

updateDisplay();
