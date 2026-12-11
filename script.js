
// OPEN BIRTHDAY GIFT

const openGift = document.getElementById("openGift");
const introScreen = document.getElementById("introScreen");
const mainWebsite = document.getElementById("mainWebsite");

openGift.addEventListener("click", () => {

    introScreen.classList.add("hide");

    mainWebsite.classList.add("show");

    createConfetti();

    setTimeout(() => {
        introScreen.style.display = "none";
    }, 1000);

});


// FLOATING PARTICLES

const particles = document.getElementById("particles");

function createParticles() {

    for (let i = 0; i < 25; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.innerHTML = ["♡", "✦", "✧", "♥"][
            Math.floor(Math.random() * 4)
        ];

        particle.style.left = Math.random() * 100 + "%";

        particle.style.fontSize = (12 + Math.random() * 18) + "px";

        particle.style.animationDuration =
            (8 + Math.random() * 12) + "s";

        particle.style.animationDelay =
            (Math.random() * 10) + "s";

        particles.appendChild(particle);

    }

}

createParticles();


// CONFETTI

function createConfetti() {

    const symbols = ["💜", "💗", "✨", "♡", "🎉", "🌸"];

    for (let i = 0; i < 45; i++) {

        const confetti = document.createElement("span");

        confetti.innerHTML =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.position = "fixed";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.top = "-30px";

        confetti.style.fontSize = (15 + Math.random() * 18) + "px";

        confetti.style.zIndex = "300";

        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration = 2000 + Math.random() * 2500;

        const animation = confetti.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        `translateY(110vh) rotate(${Math.random() * 700}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-in"
            }
        );

        animation.onfinish = () => {
            confetti.remove();
        };

    }

}


// OPEN SPECIAL LETTER

const letterButton = document.getElementById("letterButton");

const letterContent = document.getElementById("letterContent");

letterButton.addEventListener("click", () => {

    letterContent.classList.toggle("show");

    if (letterContent.classList.contains("show")) {

        letterButton.innerHTML = "Close Your Letter ✕";

    } else {

        letterButton.innerHTML = "Open Your Special Letter 💌";

    }

});


// IMAGE LIGHTBOX

const galleryImages = document.querySelectorAll(".memory-photo img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach((img) => {

    img.addEventListener("click", () => {

        lightboxImage.src = img.src;

        lightboxImage.alt = img.alt;

        lightbox.classList.add("show");

    });

});


// CLOSE IMAGE

function hideLightbox() {

    lightbox.classList.remove("show");

    lightboxImage.src = "";

}

closeLightbox.addEventListener("click", hideLightbox);


// CLOSE WHEN CLICKING OUTSIDE IMAGE

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        hideLightbox();

    }

});


// ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        hideLightbox();

    }

});
