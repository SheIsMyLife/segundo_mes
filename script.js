const discos = [
    {
        titulo: "Making Love Out Of Nothing At All",
        artista: "Air Supply",
        archivo: "Air Supply - Making Love Out Of Nothing At All.mp3",
        portada: "foto1.jpg",
        nota: "Entre el ruido del mundo y su compás,\ntú llegaste a encender mi madrugada,\ny hoy entiendo que lo que amo de verdad\nnace de ti, sin pedir ni esperar nada."
    },
    {
        titulo: "Rewrite The Stars",
        artista: "Anne-Marie & James Arthur",
        archivo: "Anne-Marie & James Arthur - Rewrite The Stars.mp3",
        portada: "foto2.jpg",
        nota: "No importa lo que diga el universo,\nsi el cielo tiene un rumbo ya trazado;\ncontigo quiero escribir un nuevo verso\ny hacer que cada instante sea a tu lado."
    },
    {
        titulo: "The Power Of Love",
        artista: "Céline Dion",
        archivo: "Céline Dion - The Power Of Love.mp3",
        portada: "foto3.jpg",
        nota: "Hay una fuerza suave en tu mirada\nque calma lo que pesa y lo que duele;\ndos meses ya de historia iluminada\ny un cariño que crece y no se mueve."
    },
    {
        titulo: "A Thousand Years",
        artista: "Christina Perri",
        archivo: "Christina Perri - A Thousand Years.mp3",
        portada: "foto4.jpg",
        nota: "Si el tiempo se midiera en esperanzas,\nyo te habría buscado desde antes;\nhoy celebro contigo estas andanzas\ny el brillo de tus ojos tan constantes."
    },
    {
        titulo: "It's you",
        artista: "Ali Gatie",
        archivo: "It's you • Ali Gatie.mp3",
        portada: "foto5.jpg",
        nota: "Puedo recorrer mil caminos distintos,\nprobar mil melodías y mil nombres,\npero en todos mis días y mis instintos\neres tú quien da sentido a mis razones."
    },
    {
        titulo: "All Of Me",
        artista: "John Legend",
        archivo: "John Legend - All Of Me.mp3",
        portada: "foto6.jpg",
        nota: "Con tus luces, tus risas y tus giros,\ncon todo lo que eres y lo que siento,\nte doy cada latido y mis suspiros,\nmi todo en este dulce y fiel momento."
    },
    {
        titulo: "Stargazin",
        artista: "Myles Smith",
        archivo: "Myles Smith - Stargazin (Lyric Video).mp3",
        portada: "foto7.jpg",
        nota: "Mirando hacia lo alto en la penumbra\nparece que las estrellas se acercaran,\ncomo tu voz que dulce me deslumbra\ncuando tus manos mi camino aclaran."
    },
    {
        titulo: "Daylight",
        artista: "Taylor Swift",
        archivo: "Taylor Swift - Daylight.mp3",
        portada: "foto8.jpg",
        nota: "Antes solo veía sombras grises,\nhoy veo claridad donde tú pisas;\nme enseñaste a mirar días felices\ny a guardar mi paz entera en tu sonrisa."
    },
    {
        titulo: "Lover",
        artista: "Taylor Swift",
        archivo: "Taylor Swift - Lover.mp3",
        portada: "foto9.jpg",
        nota: "Mi casa no es de muros ni de ladrillos,\nes el calor de estar junto a tu abrigo;\nfelices dos meses, tiernos brillos,\nquiero seguir soñando siempre contigo."
    },
    {
        titulo: "Ours",
        artista: "Taylor Swift",
        archivo: "Taylor Swift - Ours.mp3",
        portada: "foto10.jpg",
        nota: "Que hablen si quieren, que se asombre el viento,\neste pedazo de historia es nuestro y solo;\npor estos dos meses te lo comento:\ntu amor es mi calor, mi sol, mi polo."
    }
];

const fallbackImg = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><rect width="100%" height="100%" fill="#ff4d6d"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="56">♪</text></svg>'
);

let currentIndex = 0;
let isPlaying = false;
const audio = document.getElementById("audio");
const progressBar = document.getElementById("progress-bar");
const statusMsg = document.getElementById("status-msg");

function applyImageFallback(imgEl, src) {
    imgEl.onerror = function () {
        this.onerror = null;
        this.src = fallbackImg;
    };
    imgEl.src = src;
}

function renderJukebox() {
    const grid = document.getElementById("vinyl-grid");
    if (!grid) return;
    grid.innerHTML = "";

    discos.forEach((disco, idx) => {
        const isCurrent = idx === currentIndex;
        const card = document.createElement("div");
        card.className = `vinyl-card ${isCurrent ? "active" : ""} ${isCurrent && isPlaying ? "playing" : ""}`;

        const wrapper = document.createElement("div");
        wrapper.className = "vinyl-wrapper";

        const disc = document.createElement("div");
        disc.className = "vinyl-disc";

        const cover = document.createElement("img");
        cover.className = "vinyl-cover";
        cover.alt = disco.titulo;
        applyImageFallback(cover, disco.portada);

        const hole = document.createElement("div");
        hole.className = "vinyl-hole";

        const badge = document.createElement("div");
        badge.className = "play-badge";
        badge.textContent = isCurrent && isPlaying ? "❚❚" : "▶";

        disc.appendChild(cover);
        disc.appendChild(hole);
        wrapper.appendChild(disc);
        wrapper.appendChild(badge);

        const titleEl = document.createElement("div");
        titleEl.className = "card-title";
        titleEl.textContent = disco.titulo;

        const artistEl = document.createElement("div");
        artistEl.className = "card-artist";
        artistEl.textContent = disco.artista;

        card.appendChild(wrapper);
        card.appendChild(titleEl);
        card.appendChild(artistEl);
        card.onclick = () => selectDisk(idx);

        grid.appendChild(card);
    });
}

function selectDisk(index) {
    if (currentIndex === index && audio.getAttribute("src")) {
        togglePlay();
        openModal();
        return;
    }
    currentIndex = index;
    loadDisk(currentIndex);
    playAudio();
    openModal();
}

function loadDisk(index) {
    const disco = discos[index];
    if (!disco) return;

    statusMsg.textContent = "";
    audio.src = encodeURI(disco.archivo);
    audio.load();

    document.getElementById("bar-title").textContent = disco.titulo;
    document.getElementById("bar-artist").textContent = disco.artista;
    applyImageFallback(document.getElementById("bar-cover"), disco.portada);

    document.getElementById("modal-title").textContent = disco.titulo;
    document.getElementById("modal-artist").textContent = disco.artista;
    applyImageFallback(document.getElementById("modal-cover"), disco.portada);
    document.getElementById("modal-note").textContent = disco.nota;
}

function playAudio() {
    const playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise
            .then(() => {
                isPlaying = true;
                statusMsg.textContent = "";
                updateUI();
            })
            .catch(() => {
                isPlaying = false;
                updateUI();
            });
    } else {
        isPlaying = !audio.paused;
        updateUI();
    }
}

function togglePlay() {
    if (!audio.getAttribute("src")) {
        loadDisk(currentIndex);
    }

    if (audio.paused) {
        playAudio();
    } else {
        audio.pause();
        isPlaying = false;
        updateUI();
    }
}

function nextSong() {
    currentIndex = (currentIndex + 1) % discos.length;
    loadDisk(currentIndex);
    playAudio();
}

function prevSong() {
    currentIndex = (currentIndex - 1 + discos.length) % discos.length;
    loadDisk(currentIndex);
    playAudio();
}

function updateUI() {
    const icon = isPlaying ? "⏸️" : "▶️";
    document.getElementById("bar-play-btn").textContent = icon;
    document.getElementById("modal-play-btn").textContent = icon;
    renderJukebox();
}

function openModal() {
    document.getElementById("modal").classList.add("open");
}

function closeModal() {
    document.getElementById("modal").classList.remove("open");
}

audio.addEventListener("error", () => {
    isPlaying = false;
    statusMsg.textContent = `No se pudo cargar "${discos[currentIndex].archivo}". Revisa el nombre exacto en GitHub.`;
    updateUI();
});

audio.addEventListener("timeupdate", () => {
    if (audio.duration && !Number.isNaN(audio.duration)) {
        progressBar.value = (audio.currentTime / audio.duration) * 100;
        document.getElementById("current-time").textContent = formatTime(audio.currentTime);
        document.getElementById("duration").textContent = formatTime(audio.duration);
    }
});

progressBar.addEventListener("input", () => {
    if (audio.duration && !Number.isNaN(audio.duration)) {
        audio.currentTime = (progressBar.value / 100) * audio.duration;
    }
});

audio.addEventListener("ended", nextSong);

function formatTime(sec) {
    const totalSec = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
}

loadDisk(0);
renderJukebox();
