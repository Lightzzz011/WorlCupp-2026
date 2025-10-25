const logoSection = document.getElementById("logoSection");
const videoSection = document.getElementById("videoSection");
const bgVideo = document.getElementById("bgVideo");
const cheer = document.getElementById("cheerSound");
const enterBtn = document.getElementById("enterBtn");
const countdownEl = document.getElementById("countdown");

enterBtn.addEventListener("click", async () => {
  // Hide logo section
  logoSection.classList.add("hidden");

  // Show video section
  videoSection.classList.remove("hidden");

  // Play video and sound
  try {
    bgVideo.muted = false;
    bgVideo.currentTime = 0;
    await bgVideo.play();

    await cheer.play();
  } catch (err) {
    console.error("Playback blocked:", err);
  }

  // Start countdown
  setTimeout(() => {
    countdownEl.style.opacity = 1;
    startCountdown();
  }, 1000);
});

function startCountdown() {
  const kickoff = new Date("June 11, 2026 00:00:00").getTime();

  setInterval(() => {
    const diff = kickoff - Date.now();
    if (diff <= 0) {
      countdownEl.textContent = "The World Cup has begun! ⚽";
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    countdownEl.textContent = `${d}d ${h}h ${m}m ${s}s`;
  }, 1000);
}
