// OPEN THE BIRTHDAY GIFT

const openGift = document.getElementById("openGift");
const introScreen = document.getElementById("introScreen");
const mainWebsite = document.getElementById("mainWebsite");

openGift.addEventListener("click", () => {

    introScreen.style.display = "none";

    mainWebsite.classList.add("visible");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    createConfetti();

});


// CONFETTI ANIMATION

function createConfetti() {

    const symbols = ["💗", "✨", "🌸", "♡", "🎉"];

    for (let i = 0; i < 45; i++) {

        const confetti = document.createElement("div");

        confetti.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-30px";
        confetti.style.fontSize = (12 + Math.random() * 15) + "px";
        confetti.style.zIndex = "2000";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration = 2500 + Math.random() * 2500;

        const animation = confetti.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        `translateY(110vh) rotate(${Math.random() * 500}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-in",
                fill: "forwards"
            }
        );

        animation.onfinish = () => {
            confetti.remove();
        };

    }

}


// OPEN AND CLOSE LETTER

const letterButton = document.getElementById("letterButton");
const letterContent = document.getElementById("letterContent");

letterButton.addEventListener("click", () => {

    letterContent.classList.toggle("show");

    if (letterContent.classList.contains("show")) {

        letterButton.textContent = "Close Our Letter ♡";

        letterContent.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        letterButton.textContent = "Open Our Letter 💌";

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

        lightbox.classList.add("show");

    });

});


// CLOSE LIGHTBOX

closeLightbox.addEventListener("click", () => {

    lightbox.classList.remove("show");

});

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        lightbox.classList.remove("show");

    }

});


// ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        lightbox.classList.remove("show");

    }

});