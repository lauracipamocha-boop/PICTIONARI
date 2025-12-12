const imagenes = [
    {
        url: "../Recursos/imagenes/P vs NP.jpg",
        caption: "P vs NP: ¿La complejidad es fácil de verificar pero difícil de resolver?",
        alt: "P vs NP"
    },
    {
        url: "../Recursos/imagenes/The_hodge_conjecture.png",
        caption: "La Conjetura de Hodge",
        alt: "Conjetura de Hodge"
    },
    {
        url: "../Recursos/imagenes/La Conjetura de Poincaré.png",
        caption: "La Conjetura de Poincaré",
        alt: "Conjetura de Poincaré"
    },
    {
        url: "../Recursos/imagenes/Hipotesis de Riemman.png",
        caption: "La Hipótesis de Riemann",
        alt: "Hipótesis de Riemann"
    },
    {
        url: "../Recursos/imagenes/La Existencia y Suavidad de las Ecuaciones de Yang-Mills.png",
        caption: "Existencia y Suavidad de Yang-Mills",
        alt:"Yang-Mills"
    },
    {
        url: "../Recursos/imagenes/La Conjetura de Birch y Swinnerton-Dyer.png",
        caption: "Birch y Swinnerton",
        alt:"Birch"
    }
];

// ELEMENTOS
// ================================
// 1. Asegurar lectura correcta de slides
// ================================
const track = document.getElementById("carouselTrack");
let slides = document.querySelectorAll(".carousel-item"); // ahora sí lee los 6

const dotsContainer = document.getElementById("carouselDots");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let index = 0;
let intervalo;

// ================================
// 2. Clonar el primer slide DESPUÉS de leer todos los slides
// ================================
const firstClone = slides[0].cloneNode(true);
firstClone.classList.add("clone");
track.appendChild(firstClone);

let totalSlides = slides.length + 1; // 6 reales + 1 clon

// VOLVER A LEER slides (para incluir el clon)
slides = document.querySelectorAll(".carousel-item");

// ================================
// 3. Crear dots dinámicamente (solo reales)
// ================================
dotsContainer.innerHTML = "";
for (let i = 0; i < slides.length - 1; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");

    dot.addEventListener("click", () => {
        index = i;
        actualizarCarrusel();
        reiniciarIntervalo();
    });

    dotsContainer.appendChild(dot);
}

// ================================
// 4. Función perfecta para mover el carrusel
// ================================
function actualizarCarrusel() {

    // <- FORZAR ancho correcto del slide
    const anchoSlide = slides[0].getBoundingClientRect().width;

    // movimiento
    track.style.transition = "transform 0.5s ease";
    track.style.transform = `translateX(-${index * anchoSlide}px)`;

    // actualizar dots
    const dots = document.querySelectorAll(".dot");
    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index % (slides.length - 1));
    });
}

// ================================
// 5. Reset automático cuando llega al clon
// ================================
track.addEventListener("transitionend", () => {
    if (index === slides.length - 1) {
        track.style.transition = "none";
        index = 0;

        const anchoSlide = slides[0].getBoundingClientRect().width;
        track.style.transform = `translateX(0px)`;

        setTimeout(() => {
            track.style.transition = "transform 0.5s ease";
        }, 30);
    }
});

// ================================
// 6. Botones
// ================================
nextBtn.addEventListener("click", () => {
    index++;
    actualizarCarrusel();
    reiniciarIntervalo();
});

prevBtn.addEventListener("click", () => {
    index = index <= 0 ? slides.length - 2 : index - 1;
    actualizarCarrusel();
    reiniciarIntervalo();
});

// ================================
// 7. Autoplay perfecto
// ================================
function iniciarAutoplay() {
    clearInterval(intervalo);
    intervalo = setInterval(() => {
        index++;
        actualizarCarrusel();
    }, 2000);
}

function reiniciarIntervalo() {
    clearInterval(intervalo);
    iniciarAutoplay();
}

// ================================
// 8. Pausar al poner el cursor encima
// ================================
const carrusel = document.getElementById("carousel");

carrusel.addEventListener("mouseenter", () => {
    clearInterval(intervalo);
});
carrusel.addEventListener("mouseleave", () => {
    iniciarAutoplay();
});

// ================================
// 9. Iniciar carrusel
// ================================
actualizarCarrusel();
iniciarAutoplay();

