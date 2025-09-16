// Casino Prelander Interactive Elements
document.addEventListener('DOMContentLoaded', function() {
    
    // Preloader functionality
    const preloader = document.getElementById('preloader');
    const preloaderIcons = document.querySelector('.preloader-icons');
    
    // SVG symbols for falling animation
    const preloaderSymbols = [
        'Asset 10.svg', // Coin
        'Asset 3.svg',  // Clover
        'Asset 4.svg',  // Diamond
        'Asset 2.svg',  // Fire
        'Asset 5.svg',  // Gem
        'Asset 6.svg'   // Ruby
    ];
    
    // Create falling icons during preloader
    function createPreloaderIcons() {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const icon = document.createElement('img');
                const randomSymbol = preloaderSymbols[Math.floor(Math.random() * preloaderSymbols.length)];
                icon.src = randomSymbol;
                icon.className = 'preloader-falling-icon';
                icon.style.left = Math.random() * 100 + 'vw';
                icon.style.animationDelay = Math.random() * 2 + 's';
                icon.style.animationDuration = (3 + Math.random() * 2) + 's';
                
                preloaderIcons.appendChild(icon);
                
                // Remove icon after animation
                setTimeout(() => {
                    if (icon.parentNode) {
                        icon.remove();
                    }
                }, 6000);
            }, i * 200);
        }
    }
    
    // Start preloader icons animation
    createPreloaderIcons();
    
    // Continue creating icons during preloader
    const preloaderIconInterval = setInterval(createPreloaderIcons, 4000);
    
    // Hide preloader after loading is complete
    setTimeout(() => {
        clearInterval(preloaderIconInterval);
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 3500); // Show preloader for 3.5 seconds

    // Mobile touch optimization and device detection
    if ('ontouchstart' in window) {
        // Add touch-friendly classes for mobile devices
        document.body.classList.add('touch-device');
        
        // Prevent zoom on double tap for buttons
        document.querySelectorAll('button').forEach(button => {
            button.addEventListener('touchend', function(e) {
                e.preventDefault();
                this.click();
            });
        });
        
        // Add passive event listeners for better scroll performance
        document.addEventListener('touchstart', function() {}, { passive: true });
        document.addEventListener('touchmove', function() {}, { passive: true });
    }

    // Detect device orientation changes and adjust layout
    function handleOrientationChange() {
        // Force a layout recalculation after orientation change
        setTimeout(() => {
            const rolloverGame = document.querySelector('.rollover-game');
            if (rolloverGame) {
                rolloverGame.style.transform = 'translateZ(0)'; // Force GPU acceleration
            }
        }, 100);
    }

    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('resize', handleOrientationChange);

    // Optimize for different screen densities
    function optimizeForDevicePixelRatio() {
        const pixelRatio = window.devicePixelRatio || 1;
        if (pixelRatio > 1) {
            document.body.classList.add('high-dpi');
        }
    }

    optimizeForDevicePixelRatio();
    
    // Prize counter animation
    function animateCounter(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);
            element.textContent = current.toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // Animate prize amounts on load
    setTimeout(() => {
        const ultraAmount = document.querySelector('.prize-box.ultra .prize-amount');
        const maxAmount = document.querySelector('.prize-box.max .prize-amount');
        const midAmount = document.querySelector('.side-prize.left .amount');
        const minAmount = document.querySelector('.side-prize.right .amount');

        if (ultraAmount) animateCounter(ultraAmount, 150000, 202500, 2000);
        if (maxAmount) animateCounter(maxAmount, 10000, 15000, 1500);
        if (midAmount) animateCounter(midAmount, 3000, 5000, 1200);
        if (minAmount) animateCounter(minAmount, 1000, 2000, 1000);
    }, 500);

    // CTA Button interactions
    const ctaButton = document.getElementById('playNowBtn');
    
    ctaButton.addEventListener('click', function() {
        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'translateY(-5px)';
        }, 100);

        // Simulate redirect (replace with actual landing page URL)
        setTimeout(() => {
            // window.location.href = 'https://your-casino-site.com/register';
            alert('🎰 Redirecting to casino registration... 🎰');
        }, 300);
    });

    // Add hover sound effect simulation
    ctaButton.addEventListener('mouseenter', function() {
        // Create visual feedback for hover
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = '';
        }, 10);
    });

    // Particle effects on button hover
    ctaButton.addEventListener('mouseenter', createParticles);

    function createParticles() {
        const button = ctaButton;
        const rect = button.getBoundingClientRect();
        
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                background: #FFD700;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                animation: particleFloat 1s ease-out forwards;
            `;
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    }

    // Add particle animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-50px) scale(0);
            }
        }
    `;
    document.head.appendChild(style);

    // Random prize flashing effect
    function flashPrize() {
        const prizes = document.querySelectorAll('.prize-box, .side-prize');
        const randomPrize = prizes[Math.floor(Math.random() * prizes.length)];
        
        randomPrize.style.animation = 'none';
        randomPrize.style.transform = 'scale(1.1)';
        randomPrize.style.filter = 'brightness(1.5)';
        
        setTimeout(() => {
            randomPrize.style.transform = '';
            randomPrize.style.filter = '';
            randomPrize.style.animation = '';
        }, 300);
    }

    // Flash prizes randomly
    setInterval(flashPrize, 3000);

    // SVG Coin pile interaction
    const svgCoins = document.querySelectorAll('.svg-coin');
    svgCoins.forEach((coin, index) => {
        coin.addEventListener('click', function() {
            const wrapper = this.parentElement;
            wrapper.style.animation = 'none';
            wrapper.style.transform = 'scale(1.5) rotate(720deg)';
            wrapper.style.zIndex = '100';
            this.style.filter = 'drop-shadow(0 0 20px rgba(255, 215, 0, 1)) brightness(1.5)';
            
            setTimeout(() => {
                wrapper.style.transform = '';
                wrapper.style.animation = '';
                wrapper.style.zIndex = '';
                this.style.filter = '';
            }, 500);
        });
    });

    // Feature icons interaction
    const featureIcons = document.querySelectorAll('.feature-icon');
    featureIcons.forEach((icon, index) => {
        icon.addEventListener('click', function() {
            this.style.animation = 'wiggle 0.5s ease-in-out';
            this.style.filter = 'drop-shadow(0 0 25px rgba(255, 215, 0, 1)) brightness(1.3)';
            
            setTimeout(() => {
                this.style.animation = '';
                this.style.filter = '';
            }, 500);
        });
    });

    // Prize icons interaction
    const prizeIcons = document.querySelectorAll('.prize-icon');
    prizeIcons.forEach((icon, index) => {
        icon.addEventListener('click', function() {
            this.style.transform = 'rotate(720deg) scale(1.5)';
            this.style.filter = 'drop-shadow(0 0 20px rgba(255, 215, 0, 1))';
            
            setTimeout(() => {
                this.style.transform = '';
                this.style.filter = '';
            }, 600);
        });
    });

    // Center logo SVG interaction
    const centerLogo = document.querySelector('.center-logo-svg');
    if (centerLogo) {
        centerLogo.addEventListener('click', function() {
            this.style.transform = 'scale(1.3) rotate(360deg)';
            this.style.filter = 'drop-shadow(0 0 30px rgba(255, 215, 0, 1)) brightness(1.5)';
            
            setTimeout(() => {
                this.style.transform = '';
                this.style.filter = '';
            }, 800);
        });
    }

    // Add more floating SVG elements periodically
    function addFloatingSVGElement() {
        const svgAssets = ['Asset 10.svg', 'Asset 3.svg', 'Asset 4.svg'];
        const randomAsset = svgAssets[Math.floor(Math.random() * svgAssets.length)];
        
        const svgElement = document.createElement('img');
        svgElement.src = randomAsset;
        svgElement.className = 'floating-svg-element';
        svgElement.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            left: ${Math.random() * 100}%;
            animation: floatSVG ${Math.random() * 4 + 8}s linear infinite;
            filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
        `;
        
        document.querySelector('.floating-coins').appendChild(svgElement);
        
        setTimeout(() => {
            svgElement.remove();
        }, 12000);
    }

    // Add floating SVG elements every few seconds
    setInterval(addFloatingSVGElement, 2000);

    // Prize box hover effects
    const prizeBoxes = document.querySelectorAll('.prize-box');
    prizeBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(1deg)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // Add urgency timer (fake countdown)
    function addUrgencyTimer() {
        const timerElement = document.getElementById('bonusTimer');
        if (!timerElement) return;
        
        let timeLeft = 600; // 10 minutes
        
        function updateTimer() {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            timerElement.textContent = `⏰ Bonus expires: ${minutes}:${seconds.toString().padStart(2, '0')}`;
            
            if (timeLeft > 0) {
                timeLeft--;
                setTimeout(updateTimer, 1000);
            } else {
                timerElement.textContent = '🔥 BONUS EXPIRED! 🔥';
                timerElement.style.background = 'linear-gradient(45deg, #FFA500, #FF8C00)';
            }
        }
        
        updateTimer();
    }

    // Add timer after 2 seconds
    setTimeout(addUrgencyTimer, 2000);

// ... (rest of the code remains the same)
    // 3-Line Rollover functionality
    const rolloverSpin = document.getElementById('rolloverSpin');
    const rolloverWin = document.getElementById('rolloverWin');
    
    // Available SVG symbols for the rollover
    const rolloverSymbols = [
        'Asset 10.svg', // Coin
        'Asset 3.svg',  // Clover
        'Asset 4.svg',  // Diamond
        'Asset 2.svg',  // Fire
        'Asset 5.svg',  // Gem
        'Asset 6.svg'   // Ruby
    ];

    let isRolling = false;
    let rolloverAttempts = 0;

    rolloverSpin.addEventListener('click', function() {
        if (isRolling) return;
        
        rollRollover();
    });

    function rollRollover() {
        isRolling = true;
        rolloverAttempts++;
        rolloverSpin.disabled = true;
        rolloverSpin.textContent = 'SPINNING...';
        rolloverWin.textContent = '';
        rolloverWin.classList.remove('jackpot');

        // Clear any previous winning states
        document.querySelectorAll('.rollover-symbol').forEach(symbol => {
            symbol.classList.remove('winning');
        });

        // Animate each symbol changing with proper spinning
        const symbols = document.querySelectorAll('.rollover-icon');
        let animationPromises = [];

        symbols.forEach((icon, index) => {
            const promise = animateSymbolSpin(icon, index * 150);
            animationPromises.push(promise);
        });

        // Wait for all animations to complete
        Promise.all(animationPromises).then(() => {
            checkForWins();
            isRolling = false;
            rolloverSpin.disabled = false;
            rolloverSpin.textContent = rolloverAttempts >= 3 ? 'SPIN TO WIN!' : 'SPIN AGAIN!';
        });
    }

    function animateSymbolSpin(icon, delay) {
        return new Promise((resolve) => {
            setTimeout(() => {
                let spinCount = 0;
                const maxSpins = 20 + Math.random() * 15; // More spins for better effect
                const spinInterval = 80; // Faster spinning
                
                const spinAnimation = setInterval(() => {
                    // Cycle through symbols rapidly
                    const randomSymbol = rolloverSymbols[spinCount % rolloverSymbols.length];
                    icon.src = randomSymbol;
                    
                    // Add spinning visual effect
                    const rotation = (spinCount * 60) % 360;
                    icon.style.transform = `scale(0.9) rotate(${rotation}deg)`;
                    
                    spinCount++;
                    
                    if (spinCount >= maxSpins) {
                        clearInterval(spinAnimation);
                        
                        // Set final symbol based on attempt number
                        let finalSymbol;
                        if (rolloverAttempts === 3) {
                            // Force a win on third attempt - make all symbols the same
                            finalSymbol = 'Asset 2.svg'; // All fire effects for jackpot
                        } else {
                            // Random symbol for first two attempts
                            finalSymbol = rolloverSymbols[Math.floor(Math.random() * rolloverSymbols.length)];
                        }
                        
                        icon.src = finalSymbol;
                        icon.style.transform = 'scale(1) rotate(0deg)';
                        resolve();
                    }
                }, spinInterval);
            }, delay);
        });
    }

    function checkForWins() {
        const lines = [
            ['symbol1-1', 'symbol1-2', 'symbol1-3'], // Line 1
            ['symbol2-1', 'symbol2-2', 'symbol2-3'], // Line 2
            ['symbol3-1', 'symbol3-2', 'symbol3-3']  // Line 3
        ];

        let winningLines = [];
        
        lines.forEach((line, lineIndex) => {
            const symbols = line.map(id => {
                const element = document.getElementById(id);
                return element.querySelector('.rollover-icon').src;
            });
            
            // Check if all symbols in line are the same
            if (symbols[0] === symbols[1] && symbols[1] === symbols[2]) {
                winningLines.push(lineIndex + 1);
                
                // Mark winning symbols
                line.forEach(id => {
                    document.getElementById(id).classList.add('winning');
                });
            }
        });

        displayRolloverResult(winningLines);
    }

    function displayRolloverResult(winningLines) {
        if (winningLines.length > 0) {
            const prizes = {
                1: 10000,
                2: 25000,
                3: 100000
            };
            
            const totalWin = winningLines.reduce((sum, line) => sum + prizes[line], 0);
            
            // Start celebration sequence
            setTimeout(() => {
                createIconRain();
            }, 500);
            
            setTimeout(() => {
                showWinnerPopup(totalWin, winningLines);
            }, 2000);
            
            rolloverWin.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; gap: 5px;">
                    <div>🎉 JACKPOT! 🎉</div>
                    <div>Lines: ${winningLines.join(', ')}</div>
                    <div style="font-size: 1.6rem;">💰 ${totalWin.toLocaleString()} COINS! 💰</div>
                </div>
            `;
            rolloverWin.classList.add('jackpot');
            
        } else {
            rolloverWin.innerHTML = `
                <div style="color: #FFA500;">
                    ${rolloverAttempts === 1 ? 'Try Again!' : rolloverAttempts === 2 ? 'One more spin for the win!' : 'Match 3 symbols in a line to win!'}
                </div>
            `;
        }
    }

    function createIconRain() {
        const rainContainer = document.createElement('div');
        rainContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            pointer-events: none;
            z-index: 9999;
        `;
        document.body.appendChild(rainContainer);

        // Create 50 falling icons
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const icon = document.createElement('img');
                const randomSymbol = rolloverSymbols[Math.floor(Math.random() * rolloverSymbols.length)];
                icon.src = randomSymbol;
                icon.style.cssText = `
                    position: absolute;
                    width: 40px;
                    height: 40px;
                    left: ${Math.random() * 100}vw;
                    top: -50px;
                    animation: iconFall 4s linear forwards;
                    transform: rotate(${Math.random() * 360}deg);
                    filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.8));
                `;
                
                rainContainer.appendChild(icon);
                
                // Remove icon after animation
                setTimeout(() => {
                    icon.remove();
                }, 4000);
            }, i * 80);
        }

        // Remove rain container after all animations
        setTimeout(() => {
            rainContainer.remove();
        }, 6000);
    }

    function showWinnerPopup(totalWin, winningLines) {
        const popup = document.createElement('div');
        popup.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: popupFadeIn 0.5s ease-out;
        `;

        const popupContent = document.createElement('div');
        popupContent.style.cssText = `
            background: linear-gradient(145deg, #FFD700, #FFA500);
            border: 5px solid #FF6B35;
            border-radius: 25px;
            padding: 30px 20px;
            text-align: center;
            box-shadow: 0 0 50px rgba(255, 215, 0, 0.8);
            animation: popupBounce 0.6s ease-out;
            max-width: 450px;
            width: 90vw;
            color: #000;
            box-sizing: border-box;
        `;

        popupContent.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 15px; text-align: center;">🏆</div>
            <h2 style="font-size: 2rem; margin-bottom: 15px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); text-align: center; width: 100%; display: block; word-wrap: break-word; overflow-wrap: break-word; margin: 0 auto 15px auto;">
                CONGRATULATIONS!
            </h2>
            <div style="font-size: 1.3rem; margin-bottom: 15px; text-align: center;">
                You won on line${winningLines.length > 1 ? 's' : ''}: ${winningLines.join(', ')}
            </div>
            <div style="font-size: 1.8rem; font-weight: 900; margin-bottom: 25px; color: #8B0000; text-align: center;">
                💰 ${totalWin.toLocaleString()} COINS! 💰
            </div>
            <div style="text-align: center;">
                <button id="claimPrize" style="
                    background: linear-gradient(45deg, #32CD32, #228B22);
                    border: none;
                    padding: 15px 30px;
                    font-size: 1.3rem;
                    font-weight: 900;
                    color: white;
                    border-radius: 25px;
                    cursor: pointer;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                    transition: all 0.3s ease;
                ">CLAIM YOUR PRIZE!</button>
            </div>
        `;

        popup.appendChild(popupContent);
        document.body.appendChild(popup);

        // Handle claim button
        document.getElementById('claimPrize').addEventListener('click', function() {
            popup.style.animation = 'popupFadeOut 0.5s ease-in forwards';
            setTimeout(() => {
                popup.remove();
                rolloverAttempts = 0; // Reset for next game
            }, 500);
        });

        // Auto close after 10 seconds
        setTimeout(() => {
            if (popup.parentNode) {
                popup.style.animation = 'popupFadeOut 0.5s ease-in forwards';
                setTimeout(() => {
                    popup.remove();
                    rolloverAttempts = 0;
                }, 500);
            }
        }, 10000);
    }

    function createCelebrationEffect() {
        // Create multiple celebration particles
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: fixed;
                    width: 8px;
                    height: 8px;
                    background: ${Math.random() > 0.5 ? '#FFD700' : '#FF6B35'};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1000;
                    left: ${50 + (Math.random() - 0.5) * 20}%;
                    top: ${50 + (Math.random() - 0.5) * 20}%;
                    animation: celebrationParticle 2s ease-out forwards;
                `;
                
                document.body.appendChild(particle);
                
                setTimeout(() => {
                    particle.remove();
                }, 2000);
            }, i * 50);
        }
    }

    // Add celebration particle animation
    const celebrationStyle = document.createElement('style');
    celebrationStyle.textContent = `
        @keyframes celebrationParticle {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-100px) scale(0);
            }
        }
    `;
    document.head.appendChild(celebrationStyle);

    // Responsive touch interactions for mobile
    if ('ontouchstart' in window) {
        ctaButton.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        ctaButton.addEventListener('touchend', function() {
            this.style.transform = 'translateY(-5px)';
        });
    }
});

// Add some console easter eggs for developers
console.log(`
🎰 CASINO PRELANDER LOADED 🎰
═══════════════════════════════
💰 Ready to win big? 
🎲 Good luck, player!
═══════════════════════════════
`);

// Performance optimization: Reduce animations on low-end devices
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.documentElement.style.setProperty('--animation-speed', '0.5s');
}
