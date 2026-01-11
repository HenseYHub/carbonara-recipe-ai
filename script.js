const copyBtn = document.getElementById("copyBtn");
const ingredients = document.getElementById("ingredients");
const toast = document.getElementById("toast");

const timerBtn = document.getElementById("timerBtn");
const timerDisplay = document.getElementById("timerDisplay");

function showToast(message) {
  toast.textContent = message;
  setTimeout(() => (toast.textContent = ""), 2000);
}

// --- Copy ingredients ---
copyBtn.addEventListener("click", async () => {
  const text = Array.from(ingredients.querySelectorAll("li"))
    .map(li => `- ${li.textContent}`)
    .join("\n");

  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied!");
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
    showToast("Copied!");
  }
});

// --- 8-minute timer ---
const TOTAL_SECONDS = 8 * 60;
let remaining = TOTAL_SECONDS;
let intervalId = null;

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function renderTimer() {
  timerDisplay.textContent = formatTime(remaining);
}

function stopTimer() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

function resetTimer() {
  stopTimer();
  remaining = TOTAL_SECONDS;
  renderTimer();
  timerBtn.textContent = "Start 8-minute timer";
}

function startTimer() {
  if (intervalId !== null) return;

  timerBtn.textContent = "Reset timer";

  intervalId = setInterval(() => {
    remaining -= 1;
    renderTimer();

    if (remaining <= 0) {
      stopTimer();
      remaining = 0;
      renderTimer();
      showToast("Time’s up!");
      timerBtn.textContent = "Start 8-minute timer";
    }
  }, 1000);
}

timerBtn.addEventListener("click", () => {
  // If timer is running -> reset
  if (intervalId !== null) {
    resetTimer();
    return;
  }

  // If timer ended or not started -> start
  if (remaining === 0) remaining = TOTAL_SECONDS;
  startTimer();
});

renderTimer();
