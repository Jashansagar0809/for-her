const messages = [
    "Nice try! 😉",
    "Try again! ✨",
    "No chance! 😋",
    "Too slow! 🚀",
    "Wrong button? ❤️",
    "Not today! 😂"
];

// Floating Hearts Generator
function createHearts() {
    const bg = document.getElementById('bg-hearts');
    const heartSymbols = ['❤️', '💖', '🌸', '✨'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.animationDuration = Math.random() * 3 + 4 + 's';
        bg.appendChild(heart);
        
        setTimeout(() => heart.remove(), 6000);
    }, 400);
}

function moveNo(event) {
    if (event) event.preventDefault();
    const btn = document.getElementById('noBtn');
    const reaction = document.getElementById('reaction-text');
    
    // Limits
    const maxX = window.innerWidth - btn.offsetWidth - 20;
    const maxY = window.innerHeight - btn.offsetHeight - 20;
    
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    
    btn.style.position = "fixed";
    btn.style.left = newX + "px";
    btn.style.top = newY + "px";
    btn.style.zIndex = "1000";

    reaction.innerText = messages[Math.floor(Math.random() * messages.length)];
    reaction.style.color = "#ff4d6d";
}

function accepted() {
    document.getElementById('proposal-content').classList.add('hidden');
    document.getElementById('success-msg').classList.remove('hidden');
    document.getElementById('noBtn').style.display = 'none';
}

createHearts();