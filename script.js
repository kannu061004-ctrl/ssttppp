// script.js - Complete Birthday Page JavaScript

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

// Initialize all page elements and functionality
function initializePage() {
    createFloatingHearts();
    createConfetti();
    createSparkles();
    setupFireworks();
    setupVideoControls();
    setupCountdown();
    setupClickEffects();
    setupCustomizationPanel();
}

// Create floating hearts animation
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.hearts');
    if (!heartsContainer) return;
    
    for(let i = 0; i < 25; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (6 + Math.random() * 5) + 's';
        heart.style.animationDelay = (Math.random() * 5) + 's';
        heart.style.background = Math.random() > 0.5 ? '#ff69b4' : '#ffd700';
        heart.style.width = (15 + Math.random() * 15) + 'px';
        heart.style.height = heart.style.width;
        heartsContainer.appendChild(heart);
    }
}

// Create falling confetti
function createConfetti() {
    for(let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDuration = (3 + Math.random() * 4) + 's';
        confetti.style.animationDelay = (Math.random() * 5) + 's';
        confetti.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;
        confetti.style.width = (8 + Math.random() * 8) + 'px';
        confetti.style.height = confetti.style.width;
        document.body.appendChild(confetti);
    }
}

// Create sparkling effects
function createSparkles() {
    for(let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.top = Math.random() * 100 + 'vh';
        sparkle.style.animationDelay = (Math.random() * 2) + 's';
        sparkle.style.background = `hsl(${45 + Math.random() * 20}, 100%, 70%)`;
        document.body.appendChild(sparkle);
    }
}

// Setup fireworks animation
function setupFireworks() {
    // Launch fireworks periodically
    setInterval(createFirework, 1500);
    
    // Extra fireworks on special occasions
    setTimeout(() => {
        for(let i = 0; i < 5; i++) {
            setTimeout(() => createFirework(), i * 200);
        }
    }, 3000);
}

// Create individual firework
function createFirework() {
    const fireworksContainer = document.querySelector('.fireworks');
    if (!fireworksContainer) return;
    
    const firework = document.createElement('div');
    firework.classList.add('firework');
    
    const x = Math.random() * 80 + 10; // Keep within 10-90% of viewport width
    const y = Math.random() * 40 + 10; // Keep within 10-50% of viewport height
    
    firework.style.setProperty('--x', x + 'vw');
    firework.style.setProperty('--y', y + 'vh');
    firework.style.background = `hsl(${Math.random() * 360}, 100%, 60%)`;
    
    fireworksContainer.appendChild(firework);
    
    // Create explosion particles
    createExplosionParticles(x, y);
    
    // Remove firework after animation
    setTimeout(() => {
        if (firework.parentNode) {
            firework.remove();
        }
    }, 1500);
}

// Create explosion particles for fireworks
function createExplosionParticles(x, y) {
    const fireworksContainer = document.querySelector('.fireworks');
    const particleCount = 30;
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff9ff3', '#ff6b6b', '#48dbfb'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('firework-particle');
        
        // Random direction and distance
        const angle = (i / particleCount) * Math.PI * 2;
        const distance = 5 + Math.random() * 15;
        const duration = 0.8 + Math.random() * 0.7;
        
        particle.style.setProperty('--start-x', x + 'vw');
        particle.style.setProperty('--start-y', y + 'vh');
        particle.style.setProperty('--end-x', (x + Math.cos(angle) * distance) + 'vw');
        particle.style.setProperty('--end-y', (y + Math.sin(angle) * distance) + 'vh');
        particle.style.animationDuration = duration + 's';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.width = (3 + Math.random() * 4) + 'px';
        particle.style.height = particle.style.width;
        
        fireworksContainer.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, duration * 1000);
    }
}

// Setup video background controls
function setupVideoControls() {
    const video = document.getElementById('birthdayVideo');
    const videoToggle = document.getElementById('videoToggle');
    const muteToggle = document.getElementById('muteToggle');
    
    if (!video || !videoToggle || !muteToggle) return;
    
    // Toggle video play/pause
    videoToggle.addEventListener('click', function() {
        if (video.paused) {
            video.play();
            videoToggle.textContent = 'Pause Video';
            videoToggle.classList.remove('paused');
            videoToggle.classList.add('playing');
        } else {
            video.pause();
            videoToggle.textContent = 'Play Video';
            videoToggle.classList.remove('playing');
            videoToggle.classList.add('paused');
        }
    });
    
    // Toggle mute/unmute
    muteToggle.addEventListener('click', function() {
        if (video.muted) {
            video.muted = false;
            muteToggle.textContent = 'Mute';
            muteToggle.classList.remove('muted');
            muteToggle.classList.add('unmuted');
        } else {
            video.muted = true;
            muteToggle.textContent = 'Unmute';
            muteToggle.classList.remove('unmuted');
            muteToggle.classList.add('muted');
        }
    });
    
    // Add error handling for video
    video.addEventListener('error', function() {
        console.error('Error loading video:', video.error);
        document.body.style.background = 'linear-gradient(135deg, #ffb6c1, #ffd700)';
    });
    
    // Add loaded event to handle video ready state
    video.addEventListener('loadeddata', function() {
        console.log('Video loaded successfully');
    });
}

// Setup birthday countdown
function setupCountdown() {
    function updateCountdown() {
        const now = new Date();
        
        // Set next birthday date (adjust month and day as needed)
        // For demo, setting to next day
        const nextBirthday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        
        const diff = nextBirthday - now;
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // Update countdown display
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        
        if (daysEl) daysEl.textContent = days.toString().padStart(2, '0');
        if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
        if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
        if (secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');
        
        // Special effect when countdown reaches zero
        if (diff <= 0) {
            celebrateBirthday();
        }
    }
    
    // Update countdown immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Special celebration when countdown reaches zero
function celebrateBirthday() {
    // Create extra fireworks
    for(let i = 0; i < 10; i++) {
        setTimeout(() => createFirework(), i * 100);
    }
    
    // Add celebration message
    const countdownContainer = document.querySelector('.countdown');
    if (countdownContainer) {
        const celebrationMsg = document.createElement('div');
        celebrationMsg.classList.add('celebration-message');
        celebrationMsg.innerHTML = '🎉 Happy Birthday Kannu! 🎉';
        celebrationMsg.style.cssText = `
            font-size: 1.5em;
            color: var(--light-gold);
            text-align: center;
            margin-top: 10px;
            animation: pulse 1.5s infinite;
        `;
        countdownContainer.appendChild(celebrationMsg);
    }
    
    // Play birthday sound if available
    playBirthdaySound();
}

// Play birthday sound (placeholder function)
function playBirthdaySound() {
    // This would play a birthday song or sound effect
    console.log("Playing birthday celebration sound!");
    
    // Example: You could add an audio element and play it here
    /*
    const audio = new Audio('birthday-song.mp3');
    audio.play().catch(e => console.log('Audio play failed:', e));
    */
}

// Setup click effects (hearts on click)
function setupClickEffects() {
    document.addEventListener('click', function(e) {
        createClickHeart(e.clientX, e.clientY);
        
        // Occasionally create a firework on click
        if (Math.random() > 0.7) {
            createFireworkAtPosition(e.clientX, e.clientY);
        }
    });
    
    // Add keyboard support for accessibility
    document.addEventListener('keydown', function(e) {
        if (e.code === 'Space' || e.code === 'Enter') {
            createClickHeart(window.innerWidth / 2, window.innerHeight / 2);
        }
    });
}

// Create heart at click position
function createClickHeart(x, y) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.animationDuration = '3s';
    heart.style.background = Math.random() > 0.5 ? '#ff69b4' : '#ffd700';
    heart.style.position = 'fixed';
    heart.style.zIndex = '1000';
    heart.style.pointerEvents = 'none';
    
    document.body.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        if (heart.parentNode) {
            heart.remove();
        }
    }, 3000);
}

// Create firework at specific position
function createFireworkAtPosition(x, y) {
    const fireworksContainer = document.querySelector('.fireworks');
    const firework = document.createElement('div');
    firework.classList.add('firework');
    
    const xPercent = (x / window.innerWidth) * 100;
    const yPercent = (y / window.innerHeight) * 100;
    
    firework.style.setProperty('--x', xPercent + 'vw');
    firework.style.setProperty('--y', yPercent + 'vh');
    firework.style.background = `hsl(${Math.random() * 360}, 100%, 60%)`;
    
    fireworksContainer.appendChild(firework);
    
    // Create explosion at click position
    createExplosionParticles(xPercent, yPercent);
    
    setTimeout(() => {
        if (firework.parentNode) {
            firework.remove();
        }
    }, 1500);
}

// Setup customization panel functionality
function setupCustomizationPanel() {
    const togglePanel = document.getElementById('togglePanel');
    const customizationPanel = document.getElementById('customizationPanel');
    const applyChangesBtn = document.getElementById('applyChanges');
    const resetChangesBtn = document.getElementById('resetChanges');
    const photoUpload = document.getElementById('photoUpload');
    const customText = document.getElementById('customText');
    const nameInput = document.getElementById('nameInput');
    const customMessageDisplay = document.getElementById('customMessageDisplay');
    const photoGallery = document.getElementById('photoGallery');
    const signature = document.querySelector('.signature');
    
    if (!togglePanel || !customizationPanel) return;
    
    // Toggle customization panel
    togglePanel.addEventListener('click', function() {
        if (customizationPanel.style.display === 'none' || !customizationPanel.style.display) {
            customizationPanel.style.display = 'block';
            togglePanel.textContent = '✕';
        } else {
            customizationPanel.style.display = 'none';
            togglePanel.textContent = '⚙️';
        }
    });
    
    // Apply changes
    if (applyChangesBtn) {
        applyChangesBtn.addEventListener('click', function() {
            // Update custom message
            if (customText && customText.value.trim() !== '') {
                customMessageDisplay.textContent = customText.value;
                customMessageDisplay.style.display = 'block';
            }
            
            // Update names
            if (nameInput && nameInput.value.trim() !== '') {
                const names = nameInput.value.split(' and ');
                if (names.length >= 2) {
                    signature.innerHTML = `— Made with infinite love by 💕 <b>${names[0]}</b> 💕  
                    <br>For my forever favorite, <b>${names[1]}</b> 🎂💖`;
                }
            }
            
            // Show success message with celebration
            showSuccessMessage('Changes applied successfully!');
        });
    }
    
    // Reset changes
    if (resetChangesBtn) {
        resetChangesBtn.addEventListener('click', function() {
            if (customText) customText.value = '';
            if (nameInput) nameInput.value = '';
            if (customMessageDisplay) {
                customMessageDisplay.textContent = 'Add your personal message using the customization panel!';
                customMessageDisplay.style.display = 'block';
            }
            if (signature) {
                signature.innerHTML = `— Made with infinite love by 💕 <b>Harshi</b> 💕  
                <br>For my forever favorite, <b>Kannu</b> 🎂💖`;
            }
            
            // Clear photo gallery except the placeholder
            if (photoGallery) {
                photoGallery.innerHTML = '<div class="photo-frame"><div class="photo-placeholder">Add your photos using the customization panel!</div></div>';
            }
            
            showSuccessMessage('All changes have been reset!');
        });
    }
    
    // Handle photo upload
    if (photoUpload) {
        photoUpload.addEventListener('change', function(e) {
            const files = e.target.files;
            
            // Remove placeholder if it exists
            if (photoGallery.querySelector('.photo-placeholder')) {
                photoGallery.innerHTML = '';
            }
            
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    const galleryItem = document.createElement('div');
                    galleryItem.classList.add('gallery-item');
                    
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.alt = 'Uploaded memory';
                    
                    const deleteBtn = document.createElement('button');
                    deleteBtn.classList.add('delete-btn');
                    deleteBtn.innerHTML = '×';
                    deleteBtn.setAttribute('aria-label', 'Delete image');
                    deleteBtn.addEventListener('click', function() {
                        galleryItem.remove();
                        
                        // Add placeholder if no images left
                        if (photoGallery.children.length === 0) {
                            const placeholder = document.createElement('div');
                            placeholder.classList.add('photo-frame');
                            placeholder.innerHTML = '<div class="photo-placeholder">Add your photos using the customization panel!</div>';
                            photoGallery.appendChild(placeholder);
                        }
                    });
                    
                    galleryItem.appendChild(img);
                    galleryItem.appendChild(deleteBtn);
                    photoGallery.appendChild(galleryItem);
                };
                
                reader.readAsDataURL(file);
            }
            
            // Reset file input
            photoUpload.value = '';
        });
    }
}

// Show success message with celebration
function showSuccessMessage(message) {
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.textContent = message;
    messageEl.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(255, 105, 180, 0.9);
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        z-index: 10000;
        font-weight: bold;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(messageEl);
    
    // Add some celebration
    for(let i = 0; i < 3; i++) {
        setTimeout(() => createFirework(), i * 300);
    }
    
    // Remove message after delay
    setTimeout(() => {
        if (messageEl.parentNode) {
            messageEl.remove();
        }
    }, 2000);
}

// Add CSS for firework particles
function addParticleStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .firework-particle {
            position: absolute;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            animation: particleExplode 1s ease-out forwards;
            z-index: 100;
        }
        
        @keyframes particleExplode {
            0% {
                transform: translate(var(--start-x), var(--start-y)) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(var(--end-x), var(--end-y)) scale(0);
                opacity: 0;
            }
        }
        
        .celebration-message {
            animation: pulse 1.5s infinite;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
}

// Initialize particle styles when DOM is loaded
document.addEventListener('DOMContentLoaded', addParticleStyles);

// Export functions for potential module use (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializePage,
        createFloatingHearts,
        createFirework,
        setupCountdown,
        celebrateBirthday
    };
}