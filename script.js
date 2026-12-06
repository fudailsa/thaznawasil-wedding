// Opening Screen Elements

const openingScreen = document.getElementById("opening-screen");
const envelope = document.getElementById("envelope-trigger");
const openingVideo = document.getElementById("opening-video");
const greetingSection = document.getElementById("greeting-section");


// Start Opening Video When Envelope Is Clicked

envelope.addEventListener("click", async function () {

    if (openingScreen.classList.contains("video-playing")) {
        return;
    }

    openingScreen.classList.add("video-playing");

    try {
        openingVideo.playbackRate = 2;
        await openingVideo.play();
    } catch (error) {
        console.error("Video playback failed:", error);
        openingScreen.classList.remove("video-playing");
    }

});


// Show Invitation After Video Ends

openingVideo.addEventListener("ended", function () {

    openingScreen.style.display = "none";

    // Enable scrolling
    document.documentElement.classList.add("invitation-open");
    document.body.classList.add("invitation-open");

    // Show greeting section
    greetingSection.style.display = "block";

    greetingSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

// WEDDING COUNTDOWN

const weddingDate = new Date("2026-12-26T17:00:00+05:30").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = weddingDate - now;

    if (difference <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/// SAVE THE DATE - THREE SCRATCH CIRCLES

const scratchCircles = document.querySelectorAll(".scratch-circle");
let revealedScratchCircles = 0;

function triggerConfetti() {
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 150]);
    }
    const container = document.querySelector(".scratch-circles");
    const rect = container.getBoundingClientRect();

    const colors = ["#610B14", "#9B8054", "#D4AF78", "#FFFDF7", "#E8DFCD"];

    for (let i = 0; i < 200; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";

        const fromLeft = i < 60;

        const x = (Math.random() * 140 - 70);
        const y = -(Math.random() * 260 + 170);

        piece.style.left = (fromLeft ? rect.left : rect.right) + "px";
        piece.style.top = (rect.top + rect.height / 2) + "px";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.setProperty("--burst-x", x + "px");
        piece.style.setProperty("--burst-y", y + "px");
        piece.style.setProperty("--rotation", (Math.random() * 1080) + "deg");
        piece.style.animationDelay = Math.random() * 0.2 + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 3500);
    }
}

function setupScratchCircle(circle) {
    const canvas = circle.querySelector(".scratch-canvas");
    const ctx = canvas.getContext("2d");

    const rect = circle.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const width = rect.width;
    const height = rect.height;

    // BURGUNDY & GOLD METALLIC SCRATCH SURFACE

    const gradient = ctx.createLinearGradient(0, 0, width, height);

    gradient.addColorStop(0, "#8B2635");
    gradient.addColorStop(0.18, "#D4AF78");
    gradient.addColorStop(0.35, "#F5E3BD");
    gradient.addColorStop(0.52, "#9B8054");
    gradient.addColorStop(0.70, "#610B14");
    gradient.addColorStop(0.85, "#E8C99A");
    gradient.addColorStop(1, "#8B2635");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Metallic shine
    const shine = ctx.createLinearGradient(0, 0, width, height);

    shine.addColorStop(0, "rgba(255,255,255,0.40)");
    shine.addColorStop(0.5, "rgba(255,255,255,0.04)");
    shine.addColorStop(1, "rgba(255,255,255,0.35)");

    ctx.fillStyle = shine;
    ctx.fillRect(0, 0, width, height);



    let isScratching = false;
    let lastX = 0;
    let lastY = 0;
    let isRevealed = false;

    function scratch(e) {
        const canvasRect = canvas.getBoundingClientRect();

        const x = e.clientX - canvasRect.left;
        const y = e.clientY - canvasRect.top;

        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 30;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.stroke();

        lastX = x;
        lastY = y;
    }

    function checkProgress() {
        const imageData = ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        );

        const step = 8;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(canvas.width, canvas.height) / 2;

        let total = 0;
        let cleared = 0;

        for (let y = 0; y < canvas.height; y += step) {
            for (let x = 0; x < canvas.width; x += step) {

                const dx = x - centerX;
                const dy = y - centerY;

                if (dx * dx + dy * dy <= radius * radius) {
                    total++;

                    const alpha = imageData.data[
                        (y * canvas.width + x) * 4 + 3
                    ];

                    if (alpha === 0) {
                        cleared++;
                    }
                }
            }
        }

        if (cleared / total >= 0.2) {
            revealCircle();
        }
    }

    function revealCircle() {
        if (isRevealed) return;

        isRevealed = true;
        canvas.style.opacity = "0";
        canvas.style.pointerEvents = "none";

        revealedScratchCircles++;

        if (revealedScratchCircles === scratchCircles.length) {
            triggerConfetti();
        }
    }

    canvas.addEventListener("pointerdown", function (e) {
        if (isRevealed) return;

        isScratching = true;
        canvas.setPointerCapture(e.pointerId);

        const rect = canvas.getBoundingClientRect();

        lastX = e.clientX - rect.left;
        lastY = e.clientY - rect.top;

        scratch(e);
    });

    canvas.addEventListener("pointermove", function (e) {
        if (!isScratching || isRevealed) return;
        scratch(e);
    });

    canvas.addEventListener("pointerup", function () {
        if (!isScratching) return;

        isScratching = false;
        checkProgress();
    });

    canvas.addEventListener("pointercancel", function () {
        isScratching = false;
    });
}

// Initialize all three circles
scratchCircles.forEach(circle => {
    setupScratchCircle(circle);
});


/* NATURAL SCROLL REVEAL */

document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(`
        .family-intro,
        .couples-container,
        .invitation-message,
        .countdown-section,
        .parents-section,
        .family-details-container,
        .save-date-content,
        .wedding-schedule,
        .venue-section,
        .closing-section
    `);

    revealElements.forEach(element => {
        element.classList.add("scroll-reveal");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }

});
/* SUBTLE FALLING PETALS ON SCROLL */

document.addEventListener("DOMContentLoaded", function () {

    const startSection = document.querySelector(".parents-section");
    if (!startSection) return;

    const petalLayer = document.createElement("div");
    petalLayer.className = "petal-layer";
    document.body.appendChild(petalLayer);

    let petalsActive = false;
    let lastPetalTime = 0;

    function createPetal() {
        if (petalLayer.children.length >= 10) return;

        const petal = document.createElement("span");
        petal.className = "petal";

        const colors = ["#610B14", "#8B2635", "#9B8054", "#D4AF78"];

        const size = Math.random() * 5 + 5;
        const duration = Math.random() * 3 + 4;

        petal.style.left = Math.random() * 100 + "vw";
        petal.style.width = size + "px";
        petal.style.height = size * 1.5 + "px";
        petal.style.background =
            colors[Math.floor(Math.random() * colors.length)];
        petal.style.animationDuration = duration + "s";

        petalLayer.appendChild(petal);

        setTimeout(() => petal.remove(), duration * 1000);
    }

    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            petalsActive = true;
        }
    }, { threshold: 0.2 });

    observer.observe(startSection);

    window.addEventListener("scroll", function () {
        if (!petalsActive) return;

        const now = Date.now();

        if (now - lastPetalTime > 140) {
            createPetal();
            lastPetalTime = now;
        }
    }, { passive: true });

});
