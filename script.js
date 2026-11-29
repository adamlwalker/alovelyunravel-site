const lyrics = [
    "You were a shadow pretending to be a girl.",
    "Glasses catching something I couldn't place.",
    "Like you were leaving before I saw your face.",
    "Saw your face only in fractions of maybe.",
    "You broke into everything soft and severe.",
    "I was unraveled the moment you stepped in.",
    "You kept unfolding faster than I could grasp.",
    "A lovely unravel, the beautiful slip.",
    "The world tilting softly under my grip.",
    "Finding you now in the shape of a fall."
];

let peelCount = 0;
const maxPeels = lyrics.length;
const tapeLayer = document.getElementById('tape-layer');
const progressBar = document.getElementById('progress');
const lyricBox = document.getElementById('lyric-box');
const resetBtn = document.getElementById('reset-btn');
const container = document.querySelector('.unravel-container');

function updateUnravel() {
    const progress = (peelCount / maxPeels) * 100;
    progressBar.style.width = progress + '%';
    
    if (peelCount > 0 && peelCount <= maxPeels) {
        lyricBox.textContent = lyrics[peelCount - 1];
    }
    
    const opacity = 1 - (peelCount / maxPeels) * 0.85;
    const scale = 1 + (peelCount / maxPeels) * 0.05;
    tapeLayer.style.opacity = opacity;
    tapeLayer.style.transform = `scale(${scale}) rotate(${peelCount * 0.5}deg)`;
    
    if (peelCount >= maxPeels) {
        lyricBox.textContent = "Fully unraveled. The mixtape is yours.";
        tapeLayer.style.opacity = 0;
        const audio = document.getElementById('audio-player');
        if (audio) audio.play().catch(() => {});
    }
}

container.addEventListener('click', () => {
    if (peelCount < maxPeels) {
        peelCount++;
        updateUnravel();
        
        container.style.transform = 'scale(0.98)';
        setTimeout(() => container.style.transform = 'scale(1)', 100);
    }
});

resetBtn.addEventListener('click', () => {
    peelCount = 0;
    tapeLayer.style.opacity = 0.9;
    tapeLayer.style.transform = 'none';
    progressBar.style.width = '0%';
    lyricBox.textContent = "Click to start unraveling...";
});

document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

const audio = document.getElementById('audio-player');
if (audio) {
    audio.addEventListener('play', () => {
        document.querySelector('.cassette')?.classList.add('spinning');
    });
    audio.addEventListener('pause', () => {
        document.querySelector('.cassette')?.classList.remove('spinning');
    });
}