const planets = document.querySelectorAll(".planet");

const openLetter = document.getElementById("openLetter");
const letterPaper = document.getElementById("letterPaper");

const modal = document.getElementById("planetModal");

const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

const closeModal = document.getElementById("closeModal");
const memoriesGallery = document.getElementById("memoriesGallery");
const ourTimeline = document.getElementById("ourTimeline");

const abigailPlanet = document.getElementById("abigailPlanet");
const secretButton = document.getElementById("secretButton");
const secretMessage = document.getElementById("secretMessage");

const planetInfo = [
    {
        icon: "🪐",
        title: "Tu planeta",
        description: "Abigail, este planeta lleva tu nombre porque eres única en mi universo. 💗"
    },
    {
        icon: "💌",
        title: "Cartas estelares",
        description: "Aquí viven palabras que quizás no siempre digo, pero que quiero que conozcas. 💕"
    },
    {
        icon: "📸",
        title: "Nuestros recuerdos",
        description: "Cada momento bonito merece convertirse en una estrella. ✨"
    },
    {
        icon: "❤️",
        title: "Nuestro universo",
        description: "De todas las galaxias posibles, qué bonito coincidir en esta. 🌌"
    }
];

planets.forEach((planet, index) => {

    planet.addEventListener("click", () => {

        const info = planetInfo[index];

        modalIcon.textContent = info.icon;
        modalTitle.textContent = info.title;
        modalDescription.textContent = info.description;

openLetter.hidden = index !== 1;
letterPaper.hidden = true;

memoriesGallery.hidden = index !== 2;
ourTimeline.hidden = index !== 3;
abigailPlanet.hidden = index !== 0;

modal.classList.add("active");
    });

});

function closePlanet() {
    modal.classList.remove("active");
}

closeModal.addEventListener("click", closePlanet);

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        closePlanet();
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closePlanet();
    }

});

document.getElementById("explore").addEventListener("click", () => {

    document.querySelector(".planets").scrollIntoView({
        behavior: "smooth"
    });

});
openLetter.addEventListener("click", () => {

    letterPaper.hidden = false;

});
secretButton.addEventListener("click", () => {
    secretMessage.hidden = !secretMessage.hidden;
});
const ourSong = document.getElementById("ourSong");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async () => {
    if (ourSong.paused) {
        try {
            await ourSong.play();
            musicButton.textContent = "Ⅱ";
        } catch (error) {
            musicButton.textContent = "▶";
            alert("No se pudo reproducir la canción. Revisá el archivo de audio.");
        }
    } else {
        ourSong.pause();
        musicButton.textContent = "▶";
    }
});

ourSong.addEventListener("ended", () => {
    musicButton.textContent = "▶";
});