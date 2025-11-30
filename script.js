// Track if letter is open
let isLetterOpen = false;

// Function to create floating hearts
function createFloatingHearts() {
    const floatingHearts = document.getElementById('floatingHearts');
    const heartCount = 20;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        
        // Random position and animation delay
        const left = Math.random() * 100;
        const delay = Math.random() * 20;
        const duration = 6 + Math.random() * 8;
        const size = 16 + Math.random() * 20;
        
        heart.style.left = `${left}%`;
        heart.style.animationDelay = `${delay}s`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.fontSize = `${size}px`;
        heart.style.opacity = `${0.2 + Math.random() * 0.3}`;
        
        floatingHearts.appendChild(heart);
    }
}

// Function to create sparkle effect
function createSparkles(x, y, count = 12, type = 'open') {
    const heartContainer = document.querySelector('.heart-container');
    const sparkleClass = type === 'open' ? 'heart-sparkle' : 'close-sparkle';
    
    for (let i = 0; i < count; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = sparkleClass;
        
        const angle = (i / count) * Math.PI * 2;
        const distance = type === 'open' ? 30 + Math.random() * 70 : 20 + Math.random() * 50;
        const finalX = Math.cos(angle) * distance;
        const finalY = Math.sin(angle) * distance;
        
        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;
        sparkle.style.background = type === 'open' 
            ? `hsl(${Math.random() * 60 + 330}, 100%, 65%)`
            : `hsl(${Math.random() * 30 + 350}, 100%, 70%)`;
        
        heartContainer.appendChild(sparkle);
        
        // Animate sparkle
        setTimeout(() => {
            sparkle.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
            sparkle.style.transform = `translate(${finalX}px, ${finalY}px)`;
            sparkle.style.opacity = '0';
        }, 10);
        
        // Remove sparkle after animation
        setTimeout(() => {
            if (sparkle.parentNode) {
                heartContainer.removeChild(sparkle);
            }
        }, 1000);
    }
}

// Function to create gentle heart pulse
function createHeartPulse() {
    const heart = document.getElementById('heart');
    const pulses = 3;
    
    for (let i = 0; i < pulses; i++) {
        setTimeout(() => {
            heart.style.transform = 'scale(1.4)';
            setTimeout(() => {
                heart.style.transform = 'scale(1.3)';
            }, 150);
        }, i * 200);
    }
}

// Function to open the letter
function openLetter(event) {
    const letterContent = document.getElementById('letterContent');
    const heart = document.getElementById('heart');
    const clickText = document.querySelector('.click-text');
    const envelope = document.querySelector('.envelope');
    const heartContainer = document.querySelector('.heart-container');
    
    // Get click position for sparkles
    const rect = heart.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Create sparkle effect
    createSparkles(x, y, 16, 'open');
    
    // Add open class for animation
    heart.classList.remove('closing');
    heart.classList.add('open');
    
    // Create heart pulse effect
    createHeartPulse();
    
    // Envelope animation
    envelope.style.transform = 'translateY(-15px) scale(1.02)';
    setTimeout(() => {
        envelope.style.transform = 'translateY(-8px) scale(1.01)';
    }, 300);
    
    // Hide click text
    clickText.classList.add('hidden');
    
    // Show letter content with delay
    setTimeout(() => {
        letterContent.classList.remove('hide');
        letterContent.classList.add('show');
        heartContainer.classList.add('hidden');
    }, 300);
    
    isLetterOpen = true;
}

// Function to close the letter
function closeLetter(event) {
    const letterContent = document.getElementById('letterContent');
    const heart = document.getElementById('heart');
    const clickText = document.querySelector('.click-text');
    const envelope = document.querySelector('.envelope');
    const heartContainer = document.querySelector('.heart-container');
    
    // Get click position for sparkles
    const rect = heart.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Create closing sparkle effect
    createSparkles(x, y, 12, 'close');
    
    // Add closing class for animation
    heart.classList.remove('open');
    heart.classList.add('closing');
    
    // Envelope animation
    envelope.style.transform = 'translateY(-5px) scale(1.005)';
    setTimeout(() => {
        envelope.style.transform = 'translateY(0) scale(1)';
    }, 300);
    
    // Hide letter content
    letterContent.classList.remove('show');
    letterContent.classList.add('hide');
    
    // Show heart container and click text after animation
    setTimeout(() => {
        heartContainer.classList.remove('hidden');
        heart.classList.remove('closing');
        clickText.classList.remove('hidden');
        clickText.textContent = 'Click the heart to open the letter 💕';
    }, 800);
    
    isLetterOpen = false;
}

// Function to handle heart click
function handleHeartClick(event) {
    if (!isLetterOpen) {
        openLetter(event);
    } else {
        closeLetter(event);
    }
}

// Function to create background particles
function createBackgroundParticles() {
    const container = document.querySelector('.container');
    const particleCount = 8;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = '<i class="fas fa-heart"></i>';
        particle.style.position = 'absolute';
        particle.style.color = `rgba(255, 107, 107, ${0.1 + Math.random() * 0.1})`;
        particle.style.fontSize = `${20 + Math.random() * 30}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.zIndex = '0';
        particle.style.pointerEvents = 'none';
        particle.style.animation = `float ${15 + Math.random() * 20}s linear infinite`;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        
        container.appendChild(particle);
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Create floating hearts background
    createFloatingHearts();
    
    // Create background particles
    createBackgroundParticles();
    
    // Add click event to heart
    const heart = document.getElementById('heart');
    heart.addEventListener('click', handleHeartClick);
    
    // Add envelope hover effect
    const envelope = document.querySelector('.envelope');
    envelope.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 25px 60px rgba(0, 0, 0, 0.25)';
    });
    
    envelope.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.15)';
    });
    
    // Add cute hover effect to heart
    heart.addEventListener('mouseenter', function() {
        if (!this.classList.contains('open') && !this.classList.contains('closing')) {
            this.style.transform = 'scale(1.4) rotate(12deg)';
        }
    });
    
    heart.addEventListener('mouseleave', function() {
        if (!this.classList.contains('open') && !this.classList.contains('closing')) {
            this.style.transform = 'scale(1.3) rotate(0deg)';
        }
    });
});