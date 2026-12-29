// Greeting based on time of day
const greetingEl = document.getElementById("greeting");
const hour = new Date().getHours();
let greeting = "Hello, World!";
if (hour < 12) greeting = "Good morning!";
else if (hour < 18) greeting = "Good afternoon!";
else greeting = "Good evening!";
greetingEl.textContent = greeting;

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Click counter
let clicks = 0;
const clickBtn = document.getElementById("click-btn");
const clickCount = document.getElementById("click-count");

clickBtn.addEventListener("click", () => {
  clicks++;
  clickCount.textContent = `You've clicked ${clicks} ${clicks === 1 ? "time" : "times"}.`;
});

// Live clock
const clockEl = document.getElementById("clock");
function updateClock() {
  clockEl.textContent = new Date().toLocaleTimeString();
}
updateClock();
setInterval(updateClock, 1000);

// Dark mode toggle (remembers your choice)
const themeBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
