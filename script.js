// musik player
function setupMusicPlayer() {
    const music = document.getElementById('bgMusic');
    const btn = document.getElementById('playPauseBtn');

    // otomatis play (jika browser izinkan)
    music.play().catch(() => {
        btn.textContent = '▶️ play';
    });

    btn.addEventListener('click', () => {
        if (music.paused) {
            music.play();
            btn.textContent = '⏸️';
        } else {
            music.pause();
            btn.textContent = '▶️';
        }
    });
}

// teks cinta bergantian
const loveMessages = [
    "semangat ya biya, kamu hebat banget",
    "jangan lupa senyum hari ini, aku tau senyummu manis banget",
    "aku selalu percaya kamu bisa",
    "kamu selalu bikin aku jatuh cinta lagi dan lagi",
    "keep shining biya",
    "aku sayang banget sama kamu",
    "kamu itu unik, lucu, dan bikin aku pengen ketawa terus",
    "mau marahin kamu tapi liat mukamu jadi gemes aja",
    "semoga hari kamu dipenuhi keajaiban kecil, kayak kamu buat aku"
];

function startLoveTextRotation() {
    const textElement = document.getElementById('loveText');
    let index = 0;

    setInterval(() => {
        textElement.style.opacity = 0;
        setTimeout(() => {
            textElement.textContent = loveMessages[index];
            textElement.style.opacity = 1;
            index = (index + 1) % loveMessages.length;
        }, 500);
    }, 4000);
}

// confetti animasi
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#ff6b9d', '#a1c4fd', '#b399d4', '#ff9a9e', '#fad0c4'];

    for (let i = 0; i < 100; i++) {
        const piece = document.createElement('div');
        piece.classList.add('confetti-piece');
        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.animationDuration = (Math.random() * 3 + 2) + 's';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.width = (Math.random() * 8 + 5) + 'px';
        piece.style.height = (Math.random() * 8 + 5) + 'px';
        piece.style.opacity = Math.random() * 0.7 + 0.3;
        confettiContainer.appendChild(piece);

        // hapus setelah animasi selesai
        setTimeout(() => {
            piece.remove();
        }, 5000);
    }
}

// navigasi mobile
function setupMobileNav() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');

    toggle.addEventListener('click', () => {
        menu.classList.toggle('active');
    });
}

// game klik hati
function startHeartGame() {
    const gameArea = document.getElementById('gameArea');
    const messageBubble = document.getElementById('messageBubble');
    const lovePhrases = [
        "ih kamu jago banget sih!",
        "wah semangat terus ya sayang~",
        "aku makin sayang sama kamu 😘",
        "keren banget biya!",
        "you're my sunshine 🌞",
        "jangan capek ya, aku selalu di sini",
        "kamu itu istimewa banget buat aku",
        "terus semangat, aku dukung kamu!",
        "love you more every day 💖"
    ];

    function spawnHeart() {
        if (!gameArea) return;

        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '💖';
        heart.style.left = Math.random() * (gameArea.offsetWidth - 50) + 'px';
        heart.style.top = Math.random() * (gameArea.offsetHeight - 50) + 'px';
        gameArea.appendChild(heart);

        heart.addEventListener('click', () => {
            const randomPhrase = lovePhrases[Math.floor(Math.random() * lovePhrases.length)];
            messageBubble.textContent = randomPhrase;
            messageBubble.style.animation = 'none';
            setTimeout(() => {
                messageBubble.style.animation = 'pulse 1.5s infinite';
            }, 10);

            heart.remove();
            setTimeout(spawnHeart, 1000);
        });

        setTimeout(() => {
            if (heart.parentNode === gameArea) {
                heart.remove();
                setTimeout(spawnHeart, 500);
            }
        }, 3000);
    }

    // mulai game
    for (let i = 0; i < 3; i++) {
        setTimeout(spawnHeart, i * 1000);
    }
}