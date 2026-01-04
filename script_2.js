let startTimestamp = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapCount = 0;
let isRunning = false; 

const display = document.getElementById("timeDisplay");
const lapList = document.getElementById("lapList");
const lapCountElement = document.getElementById("lapCount");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");

updateDisplay(0);
updateLapCount();

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", addLap);

const nav = document.getElementById("mainNav");
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.getElementById("navLinks");

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

mobileMenu.addEventListener('click', function() {
    navLinks.classList.toggle('active');
});

document.addEventListener('click', function(event) {
    const isClickInsideNav = navLinks.contains(event.target) || mobileMenu.contains(event.target);
    if (!isClickInsideNav && window.innerWidth <= 768) {
        navLinks.classList.remove('active');
    }
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navLinks.classList.remove('active');
        }
    });
});

function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;
    startBtn.style.opacity = "0.6";
    pauseBtn.style.opacity = "1";
    lapBtn.style.opacity = "1";
    
    startTimestamp = Date.now() - elapsedTime;

    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTimestamp;
        updateDisplay(elapsedTime);
    }, 10);
}

function pauseTimer() {
    if (!isRunning) return;
    
    isRunning = false;
    clearInterval(timerInterval);
    
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    startBtn.style.opacity = "1";
    pauseBtn.style.opacity = "0.6";
}

function resetTimer() {
    if (isRunning) {
        isRunning = false;
        clearInterval(timerInterval);
    }
    
    elapsedTime = 0;
    lapCount = 0;
    
    updateDisplay(0);
    lapList.innerHTML = "";
    updateLapCount();
    
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    startBtn.style.opacity = "1";
    pauseBtn.style.opacity = "0.6";
    lapBtn.style.opacity = "0.6";
    
    startBtn.innerHTML = '<i class="fas fa-play"></i> Start';
}

function addLap() {
    if (elapsedTime === 0 || !isRunning) return;
    
    lapCount++;
    const lapItem = document.createElement("li");
    
    const lapNumber = document.createElement("span");
    lapNumber.className = "lap-number";
    lapNumber.textContent = lapCount;
    
    const lapTime = document.createElement("span");
    lapTime.textContent = formatTime(elapsedTime);
    
    lapItem.setAttribute('data-time', elapsedTime);
    
    lapItem.appendChild(lapNumber);
    lapItem.appendChild(lapTime);
    
    if (lapList.firstChild) {
        lapList.insertBefore(lapItem, lapList.firstChild);
    } else {
        lapList.appendChild(lapItem);
    }
    
    updateLapNumbers();
    updateLapCount();
}

function updateLapCount() {
    lapCountElement.textContent = `${lapCount} ${lapCount === 1 ? 'lap' : 'laps'}`;
}

function updateLapNumbers() {
    const lapItems = lapList.querySelectorAll('li');
    lapItems.forEach((item, index) => {
        const lapNumber = item.querySelector('.lap-number');
        if (lapNumber) {
            lapNumber.textContent = lapItems.length - index;
        }
    });
}

function formatTime(time) {
    const milliseconds = Math.floor(time % 1000);
    const seconds = Math.floor((time / 1000) % 60);
    const minutes = Math.floor((time / 60000) % 60);
    const hours = Math.floor(time / 3600000);

    return `${String(hours).padStart(2, "0")}:` +
           `${String(minutes).padStart(2, "0")}:` +
           `${String(seconds).padStart(2, "0")}.` +
           `${String(milliseconds).padStart(3, "0")}`;
}

function updateDisplay(time) {
    display.textContent = formatTime(time);
}
