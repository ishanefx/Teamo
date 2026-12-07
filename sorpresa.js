// =======================================================
// 1. MODAL DE LA CARTA DE AMOR
// =======================================================
const openLetterBtn = document.getElementById("open-letter-btn");
const closeLetterBtn = document.getElementById("close-letter-btn");
const closeLetterX = document.getElementById("close-letter-x");
const modalBackdrop = document.getElementById("modal-backdrop");
const letterModal = document.getElementById("letter-modal");

function abrirCarta() {
    letterModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function cerrarCarta() {
    letterModal.classList.add("hidden");
    document.body.style.overflow = "";
}

openLetterBtn.addEventListener("click", abrirCarta);
closeLetterBtn.addEventListener("click", cerrarCarta);
closeLetterX.addEventListener("click", cerrarCarta);
modalBackdrop.addEventListener("click", cerrarCarta);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !letterModal.classList.contains("hidden")) {
        cerrarCarta();
    }
});

// =======================================================
// 2. MÚSICA DE FONDO + PAUSA AUTOMÁTICA AL VER VIDEOS
// =======================================================
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");
const musicLabel = document.getElementById("music-label");
const allVideos = document.querySelectorAll("video");

function actualizarBotonMusica(sonando) {
    if (sonando) {
        musicIcon.textContent = "❚❚";
        musicLabel.textContent = "Sonando";
        musicToggle.classList.add("playing");
    } else {
        musicIcon.textContent = "▶";
        musicLabel.textContent = "Música";
        musicToggle.classList.remove("playing");
    }
}

// Intenta retomar la canción donde iba desde el inicio
window.addEventListener("load", () => {
    const tiempoGuardado = parseFloat(localStorage.getItem("musicTime") || "0");
    const estabaSonando = localStorage.getItem("musicPlaying") === "true";

    if (!isNaN(tiempoGuardado) && tiempoGuardado > 0) {
        bgMusic.currentTime = tiempoGuardado;
    }

    if (estabaSonando) {
        bgMusic.play()
            .then(() => actualizarBotonMusica(true))
            .catch(() => actualizarBotonMusica(false));
    }
});

musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
        allVideos.forEach((v) => v.pause());
        bgMusic.play()
            .then(() => actualizarBotonMusica(true))
            .catch(() => alert("Revisa que tu canción esté guardada en audio/cancion.mp3"));
    } else {
        bgMusic.pause();
        actualizarBotonMusica(false);
    }
});

// Si le da play a un video, pausa la música y los demás videos para que no se crucen los audios
allVideos.forEach((video) => {
    video.addEventListener("play", () => {
        if (!bgMusic.paused) {
            bgMusic.pause();
            actualizarBotonMusica(false);
        }
        allVideos.forEach((otro) => {
            if (otro !== video && !otro.paused) {
                otro.pause();
            }
        });
    });
});

// =======================================================
// 3. CORAZONES FLOTANTES Y PÉTALOS DE AMAPOLA
// =======================================================
const heartsContainer = document.getElementById("hearts-bg");
const simbolosCorazon = ["❤", "♥", "♡", "💕"];
const esMovil = window.innerWidth < 600;

function crearCorazon() {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = simbolosCorazon[Math.floor(Math.random() * simbolosCorazon.length)];
    heart.style.left = Math.random() * 96 + "vw";
    heart.style.fontSize = (Math.random() * 14 + 12) + "px";
    heart.style.setProperty("--drift", (Math.random() * 80 - 40).toFixed(0) + "px");
    heart.style.animationDuration = (Math.random() * 5 + 8) + "s";

    heartsContainer.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
}

function crearPetalo() {
    const petal = document.createElement("span");
    petal.className = "floating-petal";
    petal.style.left = Math.random() * 98 + "vw";
    petal.style.setProperty("--drift", (Math.random() * 90 - 45).toFixed(0) + "px");
    petal.style.animationDuration = (Math.random() * 5 + 9) + "s";

    heartsContainer.appendChild(petal);
    petal.addEventListener("animationend", () => petal.remove());
}

setInterval(crearCorazon, esMovil ? 1500 : 1000);
setInterval(crearPetalo, esMovil ? 2200 : 1600);

// =======================================================
// 4. ESTRELLITAS EN EL FONDO (CANVAS)
// =======================================================
const canvas = document.getElementById("stars-canvas");
const ctx = canvas.getContext("2d");
let estrellas = [];

function ajustarCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function crearEstrellas() {
    estrellas = [];
    const cantidad = window.innerWidth < 600 ? 40 : 80;
    for (let i = 0; i < cantidad; i++) {
        estrellas.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radio: Math.random() * 1.7 + 0.5,
            velocidadY: Math.random() * 0.2 + 0.05,
            opacidad: Math.random(),
            delta: Math.random() * 0.015 + 0.005
        });
    }
}

function animarEstrellas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const e of estrellas) {
        e.y -= e.velocidadY;
        if (e.y < -5) {
            e.y = canvas.height + 5;
            e.x = Math.random() * canvas.width;
        }
        e.opacidad += e.delta;
        if (e.opacidad >= 1 || e.opacidad <= 0.15) e.delta *= -1;

        ctx.fillStyle = `rgba(255, 225, 236, ${e.opacidad})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radio, 0, Math.PI * 2);
        ctx.fill();
    }
    requestAnimationFrame(animarEstrellas);
}

ajustarCanvas();
crearEstrellas();
animarEstrellas();
window.addEventListener("resize", () => {
    ajustarCanvas();
    crearEstrellas();
});