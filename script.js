// Diferentes preguntas para cuando dice "No"
const questions = [
    "¿Quieres ser mi Valentín mi niña?",
    "¿Estas segura te vas a quedar sin libros?",
    "¿En serio? 😢",
    "Elige bien mi amor...",
    "Otra oportunidad boba... ¿Sí? 💕",
    "Vamos, sabes que quieres decir que sí 😊",
    "Mira a tu alrededor... ¡hay corazones! ❤️",
];

let questionIndex = 0;

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const mainQuestion = document.getElementById('mainQuestion');
const successScreen = document.getElementById('successScreen');

// Evento del botón "Sí"
yesBtn.addEventListener('click', handleYes);

// Evento del botón "No"
noBtn.addEventListener('click', handleNo);

function handleYes() {
    // Mostrar pantalla de éxito
    successScreen.classList.remove('hidden');
    
    // Crear confeti
    createConfetti();
    
    // Reproducir animación del fondo
    document.body.style.animation = 'celebration 0.5s ease-out';
}

function handleNo() {
    // Cambiar la pregunta
    questionIndex = (questionIndex + 1) % questions.length;
    mainQuestion.textContent = questions[questionIndex];
    
    // Animación de shake
    mainQuestion.style.animation = 'none';
    setTimeout(() => {
        mainQuestion.style.animation = 'shake 0.5s ease-in-out';
    }, 10);
    
    // Hacer que el botón "No" sea más difícil de clickear
    moveNoButton();
}

function moveNoButton() {
    // Generar posición aleatoria
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    // En móviles, simplemente cambiar tamaño en lugar de mover
    if (window.innerWidth < 600) {
        const currentSize = parseFloat(window.getComputedStyle(noBtn).fontSize);
        if (currentSize > 10) {
            noBtn.style.fontSize = (currentSize - 2) + 'px';
        }
    } else {
        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
    }
}

function createConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    const confettiPieces = 30;
    
    for (let i = 0; i < confettiPieces; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '102';
        
        confettiContainer.appendChild(confetti);
        
        // Animar caída
        animateConfetti(confetti);
    }
}

function animateConfetti(element) {
    const startX = Math.random() * window.innerWidth;
    const endX = startX + (Math.random() - 0.5) * 300;
    const duration = 2 + Math.random() * 1;
    
    let startTime = null;
    
    function animate(currentTime) {
        if (!startTime) startTime = currentTime;
        const elapsed = (currentTime - startTime) / 1000;
        const progress = Math.min(elapsed / duration, 1);
        
        element.style.left = (startX + (endX - startX) * progress) + 'px';
        element.style.top = (progress * window.innerHeight) + 'px';
        element.style.opacity = 1 - progress;
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            element.remove();
        }
    }
    
    requestAnimationFrame(animate);
}

function getRandomColor() {
    const colors = ['#FF1493', '#FF69B4', '#FFB6C1', '#FF6347', '#FFD700', '#FF4500'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Agregar animación de shake al CSS dinámicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% {
            transform: translateX(0) rotateZ(0deg);
        }
        10% {
            transform: translateX(-10px) rotateZ(-1deg);
        }
        20% {
            transform: translateX(10px) rotateZ(1deg);
        }
        30% {
            transform: translateX(-10px) rotateZ(-1deg);
        }
        40% {
            transform: translateX(10px) rotateZ(1deg);
        }
        50% {
            transform: translateX(-10px) rotateZ(-1deg);
        }
        60% {
            transform: translateX(10px) rotateZ(1deg);
        }
        70% {
            transform: translateX(-10px) rotateZ(-1deg);
        }
        80% {
            transform: translateX(10px) rotateZ(1deg);
        }
        90% {
            transform: translateX(-10px) rotateZ(-1deg);
        }
    }
    
    @keyframes celebration {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);
