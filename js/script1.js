// ================= CONCERT COUNTDOWN (MIDNIGHT BASED) =================

// Event date: March 13, 2026 (midnight start of day)
const EVENT_DATE = new Date(2026, 2, 13, 0, 0, 0); // March = 2

function updateCountdown() {

    const now = new Date();

    // Days remaining till March 13, 2026
    const days = Math.floor(
        (EVENT_DATE - now) / (1000 * 60 * 60 * 24)
    );

    // Today midnight (end of today)
    const midnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0, 0, 0
    );

    const diff = midnight - now;

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = Math.max(days, 0);
    document.getElementById("hours").innerText = String(hours).padStart(2, "0");
    document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
    document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");
}

// Run immediately
updateCountdown();

// Update every second
setInterval(updateCountdown, 1000);s