const startBtn = document.getElementById('startTrack');
const trackingInput = document.getElementById('trackingNumber');
const resultSection = document.getElementById('resultSection');
const animatedRing = document.querySelector('.animated-ring');
const percentText = document.getElementById('percentText');
const statusMessage = document.getElementById('statusMessage');
const speedRange = document.getElementById('speedRange');

const radius = 55;
const circumference = 2 * Math.PI * radius;
animatedRing.style.strokeDasharray = circumference;

startBtn.addEventListener('click', () => {
    const number = trackingInput.value.trim();
    if (!number) {
        alert('Veuillez entrer un numéro de suivi.');
        return;
    }

    resultSection.classList.remove('hidden');
    statusMessage.textContent = "Démarrage du suivi…";
    runProgressAnimation();
});

function runProgressAnimation() {
    let progress = 0;
    const speed = parseInt(speedRange.value, 10);

    const animation = setInterval(() => {
        progress++;
        const offset = circumference - (progress / 100) * circumference;
        animatedRing.style.strokeDashoffset = offset;
        percentText.textContent = `${progress}%`;

        if (progress >= 100) {
            clearInterval(animation);
            statusMessage.textContent = "Statut : En transit 📦";
        }
    }, 50 / speed);
}