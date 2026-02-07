// Valentine's Game Logic
document.addEventListener('DOMContentLoaded', function() {
    const gameContent = document.getElementById('gameContent');
    const startGameBtn = document.getElementById('startGameBtn');
    const romanticSong = document.getElementById('romanticSong');
    
    // Auto-play MP3 music on page load
    function initMusic() {
        // Set initial state
        romanticSong.volume = 0.8;
        romanticSong.loop = true;
        
        // Multiple attempts to autoplay
        function attemptPlay() {
            romanticSong.play().then(() => {
                console.log('🎵 Hum Tere Pyar Main Sara Alam playing automatically');
                showMusicIndicator();
                musicPlaying = true;
                musicToggle.innerHTML = '🔇 Mute';
                musicToggle.style.background = 'rgba(255, 105, 180, 0.8)';
            }).catch(error => {
                console.log('Auto-play attempt failed, trying again...');
                // Try again after a short delay
                setTimeout(attemptPlay, 1000);
            });
        }
        
        // Start first attempt
        attemptPlay();
        
        // Also try on user interaction
        document.addEventListener('click', function playOnce() {
            if (!musicPlaying) {
                romanticSong.play().then(() => {
                    console.log('🎵 Music started via user interaction');
                    showMusicIndicator();
                    musicPlaying = true;
                    musicToggle.innerHTML = '🔇 Mute';
                    musicToggle.style.background = 'rgba(255, 105, 180, 0.8)';
                }).catch(e => console.log('Still cannot play music'));
            }
            document.removeEventListener('click', playOnce);
        }, { once: true });
        
        // Also try on touch for mobile
        document.addEventListener('touchstart', function playOnceTouch() {
            if (!musicPlaying) {
                romanticSong.play().then(() => {
                    console.log('🎵 Music started via touch');
                    showMusicIndicator();
                    musicPlaying = true;
                    musicToggle.innerHTML = '🔇 Mute';
                    musicToggle.style.background = 'rgba(255, 105, 180, 0.8)';
                }).catch(e => console.log('Still cannot play music'));
            }
            document.removeEventListener('touchstart', playOnceTouch);
        }, { once: true });
    }
    
    function showMusicIndicator() {
        const musicIndicator = document.createElement('div');
        musicIndicator.innerHTML = '🎵 Hum Tere Pyar Main Sara Alam Playing 🎵';
        musicIndicator.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(255, 105, 180, 0.9);
            color: white;
            padding: 0.8rem 1.5rem;
            border-radius: 50px;
            font-size: 1rem;
            z-index: 10000;
            animation: pulse 2s infinite;
            box-shadow: 0 4px 20px rgba(255, 105, 180, 0.4);
            font-family: 'Cormorant Garamond', serif;
        `;
        document.body.appendChild(musicIndicator);
        
        setTimeout(() => {
            musicIndicator.style.transition = 'opacity 1s';
            musicIndicator.style.opacity = '0';
            setTimeout(() => musicIndicator.remove(), 1000);
        }, 4000);
    }
    
    // Initialize music on load
    initMusic();
    
    let gameStep = 0;
    const gameSteps = [
        {
            question: "I've been wanting to ask you something special...",
            buttons: [{text: "Continue 💕", action: "next"}]
        },
        {
            question: "Every moment with you feels like magic ✨",
            buttons: [{text: "Awwww", action: "next"}]
        },
        {
            question: "Your smile brightens my entire world 🌟",
            buttons: [{text: "Blushing 😊", action: "next"}]
        },
        {
            question: "So here's my important question...",
            buttons: [{text: "I'm ready 💗", action: "next"}]
        },
        {
            question: "Will you be my Valentine forever? 💕",
            buttons: [{text: "YES! 💖", action: "yes"}, {text: "No 💔", action: "no"}]
        }
    ];
    
    function updateGame() {
        if (gameStep >= gameSteps.length) {
            showSuccess();
            return;
        }
        
        const currentStep = gameSteps[gameStep];
        let html = `<p class="game-question">${currentStep.question}</p>`;
        
        if (currentStep.buttons.length === 1) {
            html += `<button class="game-btn" onclick="handleGameAction('next')">${currentStep.buttons[0].text}</button>`;
        } else {
            html += '<div class="answer-buttons">';
            currentStep.buttons.forEach(btn => {
                const btnClass = btn.action === 'no' ? 'answer-btn no-btn' : 'answer-btn';
                html += `<button class="${btnClass}" onclick="handleGameAction('${btn.action}')">${btn.text}</button>`;
            });
            html += '</div>';
        }
        
        gameContent.innerHTML = html;
    }
    
    window.handleGameAction = function(action) {
        if (action === 'next') {
            gameStep++;
            updateGame();
            createHeartParticles(5);
        } else if (action === 'yes') {
            showSuccess();
            createHeartParticles(20);
        } else if (action === 'no') {
            handleNoAnswer();
        }
    };
    
    function handleNoAnswer() {
        const noResponses = [
            "Are you sure? Think again... 💕",
            "Pretty please? 🥺",
            "I'll be the best Valentine! 💖",
            "Just say yes! 🌹",
            "Your heart knows the answer... 💗"
        ];
        
        const randomResponse = noResponses[Math.floor(Math.random() * noResponses.length)];
        gameContent.innerHTML = `
            <p class="game-question">${randomResponse}</p>
            <div class="answer-buttons">
                <button class="answer-btn" onclick="handleGameAction('yes')">YES! 💖</button>
                <button class="answer-btn no-btn" onclick="handleGameAction('no')">No 💔</button>
            </div>
        `;
        
        // Shake the no button
        setTimeout(() => {
            const noBtn = document.querySelector('.no-btn');
            if (noBtn) {
                noBtn.style.animation = 'shake 0.5s';
                setTimeout(() => {
                    noBtn.style.animation = '';
                }, 500);
            }
        }, 100);
    }
    
    function showSuccess() {
        gameContent.innerHTML = `
            <div class="success-message">
                💖 YES! FOREVER VALENTINE! 💖<br>
                <span style="font-size: 1.5rem;">I love you! 🌹</span>
            </div>
        `;
        
        // Create celebration effect
        for (let i = 0; i < 30; i++) {
            setTimeout(() => createHeartParticle(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight
            ), i * 100);
        }
    }
    
    function createHeartParticles(count) {
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                createHeartParticle(
                    Math.random() * window.innerWidth,
                    window.innerHeight - 100
                );
            }, i * 100);
        }
    }
    
    function createHeartParticle(x, y) {
        const heart = document.createElement('div');
        const hearts = ['❤️', '💕', '💖', '💗', '💝', '💓', '🌹', '✨'];
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = Math.random() * 20 + 15 + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.animation = `heartFloat ${Math.random() * 2 + 2}s ease-out forwards`;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 4000);
    }
    
    // Initialize game
    updateGame();
    
    // Mobile optimizations
    if (window.innerWidth <= 768) {
        document.body.classList.add('mobile-optimized');
    }
    
    // Handle orientation changes
    window.addEventListener('orientationchange', function() {
        setTimeout(() => {
            window.scrollTo(0, 0);
        }, 100);
    });
    
    // Prevent zoom on double tap for mobile
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function (event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add parallax effect to floating hearts
    const hearts = document.querySelectorAll('.heart');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        hearts.forEach((heart, index) => {
            const speed = 0.5 + (index * 0.1);
            heart.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // Add interactive hover effects to gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // Create floating heart particles on click
    document.addEventListener('click', function(e) {
        if (e.target.closest('.gallery-item') || e.target.closest('.message-card')) {
            createHeartParticle(e.clientX, e.clientY);
        }
    });
    
    // Touch support for mobile
    document.addEventListener('touchstart', function(e) {
        if (e.target.closest('.gallery-item') || e.target.closest('.message-card')) {
            const touch = e.touches[0];
            createHeartParticle(touch.clientX, touch.clientY);
        }
    });
    
    // Add CSS animation for heart particles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes heartFloat {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: translateY(-200px) scale(1.5) rotate(360deg);
            }
        }
        
        .mobile-optimized {
            touch-action: manipulation;
        }
    `;
    document.head.appendChild(style);
    
    // Enhanced music toggle for MP3 player
    let musicPlaying = false;
    const musicToggle = document.createElement('button');
    musicToggle.innerHTML = '🎵 Play Song';
    musicToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: rgba(255, 182, 193, 0.8);
        border: none;
        border-radius: 50%;
        width: 60px;
        height: 60px;
        font-size: 24px;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;
    
    musicToggle.addEventListener('click', function() {
        musicPlaying = !musicPlaying;
        
        if (musicPlaying) {
            romanticSong.play();
            this.innerHTML = '🔇 Mute';
            this.style.background = 'rgba(255, 105, 180, 0.8)';
            showMusicIndicator();
        } else {
            romanticSong.pause();
            this.innerHTML = '🎵 Play Song';
            this.style.background = 'rgba(255, 182, 193, 0.8)';
        }
    });
    
    musicToggle.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    musicToggle.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    document.body.appendChild(musicToggle);
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 1s ease-in';
            document.body.style.opacity = '1';
        }, 100);
    });
});
