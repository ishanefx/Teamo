// =======================================================
// 1. TEMPORIZADOR EN HORA EXACTA DE PERÚ (UTC-5)
// =======================================================
let fechaObjetivo = new Date("2026-12-07T00:00:00-05:00").getTime();

// TRUCO PARA PROBAR ANTES DE LAS 12:00 AM:
// Cambia "false" a "true" para ver en 5 segundos cómo sale el mensaje
// y se desbloquea el botón. Luego devuélvelo a "false" antes de enviarlo.
const MODO_PRUEBA = true;
if (MODO_PRUEBA) {
    fechaObjetivo = Date.now() + 5000;
}

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const statusMessageEl = document.getElementById("status-message");
const giftBtn = document.getElementById("gift-action-btn");
const hintTextEl = document.getElementById("hint-text");

let yaCelebrado = false;

function agregarCero(num) {
    return num < 10 ? "0" + num : String(num);
}

function activarAniversario() {
    if (yaCelebrado) return;
    yaCelebrado = true;

    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";

    // Mensaje exacto al llegar a las 12:00 AM
    statusMessageEl.textContent = "❤️ ¡Felicidades, cumplimos nuestro primer año, te amo mucho, Maciel! ❤️";
    statusMessageEl.classList.add("celebrate");

    // Desbloquea el botón brillante para ir a la caja de regalo
    giftBtn.disabled = false;
    giftBtn.classList.remove("locked");
    giftBtn.classList.add("unlocked");
    giftBtn.textContent = "🎁 ABRIR SORPRESA 🎁";

    if (hintTextEl) {
        hintTextEl.style.display = "none";
    }

    // Explosión romántica de corazones y pétalos de amapola al dar las 12
    for (let i = 0; i < 22; i++) {
        setTimeout(() => {
            crearCorazon();
            if (i % 2 === 0) crearPetalo();
        }, i * 110);
    }
}

function actualizarTemporizador() {
    const ahora = Date.now();
    const diferencia = fechaObjetivo - ahora;

    if (diferencia <= 0) {
        activarAniversario();
        clearInterval(intervalo);
        return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    daysEl.textContent = agregarCero(dias);
    hoursEl.textContent = agregarCero(horas);
    minutesEl.textContent = agregarCero(minutos);
    secondsEl.textContent = agregarCero(segundos);

    if (dias === 0 && horas === 0 && minutos === 0) {
        statusMessageEl.textContent = "⏳ ¡Solo unos segundos más, Maciel!... ✨";
    } else {
        statusMessageEl.textContent = "⏳ Falta muy poco para las 12:00 AM... ✨";
    }
}

actualizarTemporizador();
const intervalo = setInterval(actualizarTemporizador, 1000);

// Pasar a la página 2 (caja de regalo) guardando el estado de la música
giftBtn.addEventListener("click", () => {
    if (!giftBtn.disabled) {
        if (bgMusic && !bgMusic.paused) {
            localStorage.setItem("musicTime", String(bgMusic.currentTime));
            localStorage.setItem("musicPlaying", "true");
        } else {
            localStorage.setItem("musicPlaying", "false");
        }
        window.location.href = "./sorpresa.html";
    }
});

// =======================================================
// 2. REPRODUCTOR DE MÚSICA (IPHONE, ANDROID Y LAPTOP)
// =======================================================
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");
const musicLabel = document.getElementById("music-label");

musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play()
            .then(() => {
                musicIcon.textContent = "❚❚";
                musicLabel.textContent = "Sonando";
                musicToggle.classList.add("playing");
            })
            .catch(() => {
                alert("No se pudo reproducir el audio. Verifica que tu archivo esté en audio/cancion.mp3");
            });
    } else {
        bgMusic.pause();
        musicIcon.textContent = "▶";
        musicLabel.textContent = "Música";
        musicToggle.classList.remove("playing");
    }
});

// =======================================================
// 3. CORAZONES FLOTANTES Y PÉTALOS DE AMAPOLA
// =======================================================
const heartsContainer = document.getElementById("hearts-bg");
const simbolosCorazon = ["❤", "♥", "♡", "💕"];
const esMovil = window.innerWidth < 600;

function crearCorazon() {
    if (!heartsContainer) return;

    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = simbolosCorazon[Math.floor(Math.random() * simbolosCorazon.length)];

    const tamano = Math.random() * (esMovil ? 14 : 18) + 12;
    const duracion = Math.random() * 5 + 7;
    const desvio = (Math.random() * 90 - 45).toFixed(0) + "px";

    heart.style.left = Math.random() * 96 + "vw";
    heart.style.fontSize = tamano + "px";
    heart.style.setProperty("--drift", desvio);
    heart.style.animationDuration = duracion + "s";

    heartsContainer.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
}

function crearPetalo() {
    if (!heartsContainer) return;

    const petal = document.createElement("span");
    petal.className = "floating-petal";

    const escala = Math.random() * 0.6 + 0.7;
    const duracion = Math.random() * 5 + 8;
    const desvio = (Math.random() * 110 - 55).toFixed(0) + "px";

    petal.style.left = Math.random() * 98 + "vw";
    petal.style.width = (14 * escala).toFixed(1) + "px";
    petal.style.height = (18 * escala).toFixed(1) + "px";
    petal.style.setProperty("--drift", desvio);
    petal.style.animationDuration = duracion + "s";

    heartsContainer.appendChild(petal);
    petal.addEventListener("animationend", () => petal.remove());
}

// Genera corazones y pétalos de forma continua sin sobrecargar celulares
setInterval(crearCorazon, esMovil ? 1200 : 800);
setInterval(crearPetalo, esMovil ? 1900 : 1300);

// Arranca con unos cuantos visibles apenas abre la página
for (let i = 0; i < 5; i++) {
    setTimeout(crearCorazon, i * 450);
    setTimeout(crearPetalo, i * 650);
}

// =======================================================
// 4. ESTRELLITAS Y DESTELLOS EN EL FONDO (CANVAS)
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
    const cantidad = window.innerWidth < 600 ? 45 : 90;
    const colores = [
        "255, 240, 245",
        "255, 185, 205",
        "246, 213, 176"
    ];

    for (let i = 0; i < cantidad; i++) {
        estrellas.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radio: Math.random() * 1.9 + 0.6,
            velocidadY: Math.random() * 0.22 + 0.06,
            opacidad: Math.random(),
            deltaOpacidad: Math.random() * 0.015 + 0.005,
            color: colores[Math.floor(Math.random() * colores.length)],
            brilloCruz: Math.random() > 0.82
        });
    }
}

function dibujarEstrella(e) {
    ctx.fillStyle = `rgba(${e.color}, ${e.opacidad})`;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.radio, 0, Math.PI * 2);
    ctx.fill();

    // Destello en cruz para algunas estrellas
    if (e.brilloCruz && e.opacidad > 0.55) {
        const largo = e.radio * 3.8;
        ctx.strokeStyle = `rgba(${e.color}, ${e.opacidad * 0.65})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(e.x - largo, e.y);
        ctx.lineTo(e.x + largo, e.y);
        ctx.moveTo(e.x, e.y - largo);
        ctx.lineTo(e.x, e.y + largo);
        ctx.stroke();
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

        e.opacidad += e.deltaOpacidad;
        if (e.opacidad >= 1 || e.opacidad <= 0.15) {
            e.deltaOpacidad *= -1;
        }

        dibujarEstrella(e);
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