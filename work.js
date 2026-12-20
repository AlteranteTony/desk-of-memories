//console.log("javascript connected");

const timer = document.getElementById("timer");

const targetDate = new Date("2027-02-24T00:00:00+05:30").getTime();

function updateCountdown() {
     const now = Date.now();
     const distance = targetDate - now;

     const days = Math.floor(distance / 86400000);
     const hours = Math.floor((distance / 3600000) % 24);
     const minutes = Math.floor((distance / 60000) % 60);
     const seconds = Math.floor((distance / 1000) % 60);

    timer.textContent = distance <= 0
        ? "EXPIRED"
        : `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

updateCountdown();
setInterval(updateCountdown, 1000);


// damn js is confusing