let [seconds, minutes, hours] = [0, 0, 0];
let displayTime = document.getElementById("displayTime");
let timer = null;

function stopwatch() {
    seconds++;

    if (seconds === 60) {
        seconds = 0;
        minutes++;
        if (minutes === 60) {
            minutes = 0;
            hours++;
        }
    }

    displayTime.innerHTML =
        String(hours).padStart(2, "0") +
        ":" +
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");
}

function watchStart() {
    if (timer) return; // 👈 THIS prevents multiple intervals
    timer = setInterval(stopwatch, 1000);
}

function watchStop() {
    clearInterval(timer);
    timer = null; // 👈 reset state properly
}

function watchReset() {
    clearInterval(timer);
    timer = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    displayTime.innerHTML = "00:00:00";
}
