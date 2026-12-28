const messages = [
    "I love youuuuu forever.",
    "I'm proud of you, and I believe in you even when you don't believe in yourself.",
    "I'm always here for you, now and forever. I'll never leave you.",
    "I'm your girlfriend, and I promise I'll help you with everything."
];

const enterButton = document.getElementById("enterButton");
const welcomePage = document.getElementById("welcomePage");
const mainPage = document.getElementById("mainPage");

const stars = document.querySelectorAll(".message-star");
const progressText = document.getElementById("progressText");

const messageModal = document.getElementById("messageModal");
const messageText = document.getElementById("messageText");
const closeModal = document.getElementById("closeModal");

const finalSection = document.getElementById("finalSection");
const finalStar = document.getElementById("finalStar");

const finalModal = document.getElementById("finalModal");
const closeFinalModal = document.getElementById("closeFinalModal");

let openedStars = new Set();

enterButton.addEventListener("click", () => {
    welcomePage.classList.add("hidden");
    mainPage.classList.remove("hidden");
});

stars.forEach((star) => {
    star.addEventListener("click", () => {
        const index = Number(star.dataset.index);

        if (openedStars.has(index)) {
            return;
        }

        openedStars.add(index);

        star.classList.add("opened");

        messageText.textContent = messages[index];
        messageModal.classList.remove("hidden");

        progressText.textContent =
            `${openedStars.size} / 4 stars opened`;

        if (openedStars.size === 4) {
            finalSection.classList.remove("hidden");
        }
    });
});

closeModal.addEventListener("click", () => {
    messageModal.classList.add("hidden");
});

messageModal.addEventListener("click", (event) => {
    if (event.target === messageModal) {
        messageModal.classList.add("hidden");
    }
});

finalStar.addEventListener("click", () => {
    finalModal.classList.remove("hidden");
});

closeFinalModal.addEventListener("click", () => {
    finalModal.classList.add("hidden");
});

finalModal.addEventListener("click", (event) => {
    if (event.target === finalModal) {
        finalModal.classList.add("hidden");
    }
});

const background = document.getElementById("starsBackground");

for (let i = 0; i < 90; i++) {
    const star = document.createElement("span");

    star.classList.add("twinkle-star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.animationDuration = (2 + Math.random() * 3) + "s";

    background.appendChild(star);
}
