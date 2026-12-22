
/* =========================
   SETTINGS
========================= */

// CHANGE THIS TO YOUR REAL ANNIVERSARY DATE
// Format: YYYY-MM-DD
const anniversaryDate = new Date("2026-06-12T00:00:00");


/* =========================
   FLOATING HEARTS
========================= */

const heartsContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 20 + 12) + "px";

    heart.style.animationDuration =
        (Math.random() * 3 + 4) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 1000);


/* =========================
   MUSIC PLAYER
========================= */

const music = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {

    if (music.paused) {

        try {
            await music.play();

            musicBtn.innerHTML = "❚❚";
            musicBtn.setAttribute("aria-label", "Pause music");

        } catch (error) {
            alert("Please check your music file in the music folder.");
        }

    } else {

        music.pause();

        musicBtn.innerHTML = "▶";
        musicBtn.setAttribute("aria-label", "Play music");

    }

});

music.addEventListener("ended", () => {
    musicBtn.innerHTML = "▶";
});


/* =========================
   RELATIONSHIP COUNTER
========================= */

function updateCounter() {

    const now = new Date();

    if (isNaN(anniversaryDate.getTime()) ||
        anniversaryDate > now) {

        document.getElementById("days").textContent = "0";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;
    }

    const difference = now - anniversaryDate;

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCounter();

setInterval(updateCounter, 1000);


/* =========================
   GALLERY LIGHTBOX
========================= */

const galleryImages = document.querySelectorAll(".photo-card img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxCaption = document.getElementById("lightboxCaption");

const closeLightbox = document.getElementById("lightboxClose");

const nextPhoto = document.getElementById("nextPhoto");

const prevPhoto = document.getElementById("prevPhoto");

let currentPhoto = 0;

function showPhoto(index) {

    currentPhoto =
        (index + galleryImages.length) % galleryImages.length;

    const selectedImage = galleryImages[currentPhoto];

    lightboxImage.src = selectedImage.src;

    lightboxImage.alt = selectedImage.alt;

    lightboxCaption.textContent =
        selectedImage.parentElement.querySelector("p")?.textContent || "";

}

galleryImages.forEach((image, index) => {

    image.addEventListener("click", () => {

        showPhoto(index);

        lightbox.classList.add("show");

        document.body.style.overflow = "hidden";

        closeLightbox.focus();

    });

});

function hideLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

}

closeLightbox.addEventListener("click", hideLightbox);

nextPhoto.addEventListener("click", () => {
    showPhoto(currentPhoto + 1);
});

prevPhoto.addEventListener("click", () => {
    showPhoto(currentPhoto - 1);
});

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        hideLightbox();
    }

});

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") {
        hideLightbox();
    }

    if (event.key === "ArrowRight") {
        showPhoto(currentPhoto + 1);
    }

    if (event.key === "ArrowLeft") {
        showPhoto(currentPhoto - 1);
    }

});


/* =========================
   ANIMATED LOVE LETTER
========================= */

const envelope = document.getElementById("envelope");

const loveLetter = document.getElementById("loveLetter");

envelope.addEventListener("click", () => {

    loveLetter.classList.toggle("show");

    const isOpen = loveLetter.classList.contains("show");

    envelope.innerHTML = isOpen
        ? '<span class="envelope-icon">💗</span><span>Close letter</span>'
        : '<span class="envelope-icon">💌</span><span>Click to open</span>';

    if (isOpen) {
        loveLetter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

});


/* =========================
   CONFETTI EFFECT
========================= */

function createConfetti() {

    const confetti = document.createElement("div");

    const shapes = ["❤️", "💕", "💗", "✨", "🌸"];

    confetti.classList.add("confetti");

    confetti.innerHTML =
        shapes[Math.floor(Math.random() * shapes.length)];

    confetti.style.left = Math.random() * 100 + "vw";

    confetti.style.fontSize =
        (Math.random() * 15 + 15) + "px";

    confetti.style.animationDuration =
        (Math.random() * 2 + 2) + "s";

    document.body.appendChild(confetti);

    setTimeout(() => {
        confetti.remove();
    }, 4000);

}


/* =========================
   SURPRISE BUTTON
========================= */

const surpriseBtn = document.getElementById("surpriseBtn");

const surpriseMessage =
    document.getElementById("surprise-message");

surpriseBtn.addEventListener("click", () => {

    surpriseMessage.classList.add("show");

    surpriseBtn.textContent = "I Love You! ❤️";

    // Create floating hearts
    for (let i = 0; i < 20; i++) {

        setTimeout(createHeart, i * 100);

    }

    // Create confetti
    for (let i = 0; i < 40; i++) {

        setTimeout(createConfetti, i * 50);

    }

    surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


/* =========================
   MOBILE NAVIGATION
========================= */

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuBtn.innerHTML = isOpen ? "✕" : "☰";

    menuBtn.setAttribute("aria-expanded", String(isOpen));

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuBtn.innerHTML = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll("section[id]");

const navItems = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {

    let current = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();
