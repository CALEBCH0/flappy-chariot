class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');

        this.state = 'menu'; // menu, playing, cutscene, gameover
        this.lastTime = 0;
        this.scrollX = 0;
        this.distance = 0;
        this.debug = false; // Toggle for visual debugging

        this.keys = {};
        this.setupEventListeners();

        this.instabilityFill = document.getElementById('instability-fill');
        this.scoreElement = document.getElementById('score');

        this.instability = 0;
        this.maxInstability = 100;

        this.gameStarted = false;

        // Configurable path length
        this.pathLength = 7200; // Default length, can be adjusted

        // Segment tracking for obstacles
        this.currentSegment = 'up'; // up, flat, down
        this.previousSegment = 'up';

        // Load sky background image
        this.skyImage = new Image();
        this.skyImage.src = './resources/sky.png';
        this.skyImageLoaded = false;

        this.skyImage.onload = () => {
            this.skyImageLoaded = true;
            console.log('Sky background image loaded successfully');
        };

        this.skyImage.onerror = () => {
            console.log('Failed to load sky background image, using fallback');
        };

        // Load throneroom image for prologue
        this.throneroomImage = new Image();
        this.throneroomImage.src = './resources/throneroom.png';
        this.throneroomImageLoaded = false;

        this.throneroomImage.onload = () => {
            this.throneroomImageLoaded = true;
            console.log('Throneroom image loaded successfully');
        };

        this.throneroomImage.onerror = () => {
            console.log('Failed to load throneroom image, using fallback');
        };

        // Load crying image for prologue narrative
        this.cryingImage = new Image();
        this.cryingImage.src = './resources/crying.png';
        this.cryingImageLoaded = false;

        this.cryingImage.onload = () => {
            this.cryingImageLoaded = true;
            console.log('Crying image loaded successfully');
        };

        this.cryingImage.onerror = () => {
            console.log('Failed to load crying image, using fallback');
        };

        // Load good ending image for good ending cutscene
        this.goodEndingImage = new Image();
        this.goodEndingImage.src = './resources/good-ending.png';
        this.goodEndingImageLoaded = false;

        this.goodEndingImage.onload = () => {
            this.goodEndingImageLoaded = true;
            console.log('Good ending image loaded successfully:', this.goodEndingImage.src);
        };

        this.goodEndingImage.onerror = (e) => {
            console.log('Failed to load good ending image:', this.goodEndingImage.src);
            console.error('Image load error:', e);
        };

        // Load earth strip images
        this.iceImage = new Image();
        this.iceImage.src = './resources/ice.png';
        this.iceImageLoaded = false;

        this.iceImage.onload = () => {
            this.iceImageLoaded = true;
            console.log('Ice earth image loaded successfully');
        };

        this.iceImage.onerror = () => {
            console.log('Failed to load ice earth image');
        };

        this.fireImage = new Image();
        this.fireImage.src = './resources/fire.png';
        this.fireImageLoaded = false;

        this.fireImage.onload = () => {
            this.fireImageLoaded = true;
            console.log('Fire earth image loaded successfully');
        };

        this.fireImage.onerror = () => {
            console.log('Failed to load fire earth image');
        };

        this.forestImage = new Image();
        this.forestImage.src = './resources/forest.png';
        this.forestImageLoaded = false;

        this.forestImage.onload = () => {
            this.forestImageLoaded = true;
            console.log('Forest earth image loaded successfully');
        };

        this.forestImage.onerror = () => {
            console.log('Failed to load forest earth image');
        };

        // Load Zeus image for bad ending
        this.zeusImage = new Image();
        this.zeusImage.src = './resources/zeus.png';
        this.zeusImageLoaded = false;

        this.zeusImage.onload = () => {
            this.zeusImageLoaded = true;
            console.log('Zeus image loaded successfully');
        };

        this.zeusImage.onerror = () => {
            console.log('Failed to load Zeus image, using fallback');
        };

        // Load lightning image for bad ending
        this.lightningImage = new Image();
        this.lightningImage.src = './resources/lightning.png';
        this.lightningImageLoaded = false;

        this.lightningImage.onload = () => {
            this.lightningImageLoaded = true;
            console.log('Lightning image loaded successfully');
        };

        this.lightningImage.onerror = () => {
            console.log('Failed to load Lightning image, using fallback');
        };

        // Bad ending animation state
        this.badEndingState = null;
        this.zeusY = -200;
        this.showLightning = false;
        this.lightningTimer = 0;

        this.showMenu();
    }

    setupEventListeners() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true;
            this.keys[e.code] = true;

            if ((this.state === 'cutscene' || this.state === 'good-ending' || this.state === 'bad-ending') && e.code === 'Space') {
                cutsceneManager.nextDialogue();
            }

            if ((this.state === 'cutscene' || this.state === 'good-ending') && (e.code === 'KeyS' || e.key.toLowerCase() === 's')) {
                cutsceneManager.skipToEnd();
            }
        });

        document.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;
            this.keys[e.code] = false;
        });

        document.getElementById('start-game').addEventListener('click', () => {
            this.startPrologue();
        });

        document.getElementById('restart-button').addEventListener('click', () => {
            this.restart();
        });

        document.getElementById('good-ending-restart-button').addEventListener('click', () => {
            this.restart();
        });

        document.getElementById('skip-prologue').addEventListener('click', () => {
            cutsceneManager.skipToEnd();
        });

        document.getElementById('bottom-skip-button').addEventListener('click', () => {
            cutsceneManager.skipToEnd();
        });

        window.addEventListener('resize', () => {
            this.resizeCanvas();
        });

        this.resizeCanvas();
    }

    resizeCanvas() {
        const container = document.getElementById('game-container');
        const rect = container.getBoundingClientRect();

        this.canvas.width = Math.min(800, rect.width - 40);
        this.canvas.height = Math.min(600, rect.height - 40);
    }

    showMenu() {
        this.state = 'menu';
        document.getElementById('menu-overlay').classList.remove('hidden');
        document.getElementById('cutscene-overlay').classList.add('hidden');
    }

    startPrologue() {
        this.state = 'cutscene';
        document.getElementById('menu-overlay').classList.add('hidden');
        document.getElementById('cutscene-overlay').classList.remove('hidden');

        cutsceneManager.startPrologue(() => {
            this.startGame();
        });
    }

    startGame() {
        this.state = 'playing';
        document.getElementById('cutscene-overlay').classList.add('hidden');

        // Clear all key states to prevent stuck keys
        this.keys = {};

        // Reset all game state
        this.scrollX = 0;
        this.distance = 0;
        this.instability = 0;
        this.lastTime = 0; // Reset timing

        // Reset segment tracking
        this.currentSegment = 'up';
        this.previousSegment = 'up';

        // Update UI immediately to show reset values
        this.updateUI();

        // Start at the middle of the screen
        const startY = this.canvas.height / 2; // Middle of screen

        if (!this.player) {
            this.player = new Player(100, startY);
        } else {
            this.player.reset(100, startY);
        }

        if (!this.obstacleManager) {
            this.obstacleManager = new ObstacleManager();
        } else {
            this.obstacleManager.reset();
        }

        this.gameStarted = true;
        this.gameLoop();
    }

    gameLoop(currentTime = 0) {
        if (this.state !== 'playing' && this.state !== 'bad-ending') {
            return;
        }

        const deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;

        this.update(deltaTime);
        this.render();

        if (this.state === 'playing' || this.state === 'bad-ending') {
            requestAnimationFrame((time) => this.gameLoop(time));
        }
    }

    update(deltaTime) {
        if (!deltaTime || deltaTime > 0.1) deltaTime = 1/60;

        // Handle bad ending animation
        if (this.state === 'bad-ending') {
            this.updateBadEndingAnimation(deltaTime);
            return;
        }

        // Check if we've reached the end of the course
        if (this.scrollX < this.pathLength - this.canvas.width) {
            this.scrollX += 200 * deltaTime;
        } else {
            // Player reached the end - trigger good ending
            this.goodEnding();
            return;
        }
        this.distance = Math.max(0, Math.floor(this.scrollX / 10));

        this.player.update(deltaTime, this.keys);

        // Update segment tracking
        this.updateCurrentSegment();

        this.obstacleManager.update(deltaTime, this.scrollX);

        this.checkPathCollision();
        this.checkObstacleCollisions();

        this.updateInstability(deltaTime);
        this.updateUI();

        // Check if player hit the earth strip (bottom of screen)
        const earthHeight = 80;
        if (this.player.y >= this.canvas.height - earthHeight) {
            console.log('EARTH COLLISION - GAME OVER:', {
                playerY: this.player.y,
                earthThreshold: this.canvas.height - earthHeight,
                canvasHeight: this.canvas.height
            });
            this.badEnding();
        }

        if (this.instability >= this.maxInstability) {
            console.log('INSTABILITY MAX REACHED - GAME OVER:', {
                instability: this.instability,
                maxInstability: this.maxInstability
            });
            this.badEnding();
        }
    }

    updateBadEndingAnimation(deltaTime) {
        if (this.badEndingState === 'zeus-descending') {
            console.log('Zeus descending, Y position:', this.zeusY);
            // Make Zeus descend from top
            this.zeusY += 150 * deltaTime; // Zeus descent speed
            if (this.zeusY >= this.canvas.height / 4 - 200) {
                // Zeus reached position (200 pixels higher), show dialogue
                console.log('Zeus reached position, starting dialogue');
                this.badEndingState = 'zeus-dialogue';
                cutsceneManager.startBadEndingDialogue(() => {
                    // Dialogue finished, trigger lightning
                    console.log('Bad ending dialogue finished, triggering lightning');
                    this.badEndingState = 'lightning-strike';
                    this.showLightning = true;
                    this.lightningTimer = 0;
                });
            }
        } else if (this.badEndingState === 'lightning-strike') {
            this.lightningTimer += deltaTime;
            console.log('Lightning timer:', this.lightningTimer);
            if (this.lightningTimer > 1.0) {
                // Lightning finished after 1 second, show tombstone directly
                console.log('Lightning finished, showing tombstone directly');
                this.badEndingState = 'epilogue';
                cutsceneManager.startEpilogueDirectly(() => {
                    // Epilogue finished
                });
            }
        }
    }

    checkPathCollision() {
        const pathY = this.getPathY(this.player.x + this.scrollX);
        const pathTop = pathY - 60; // Doubled from 30 to 60
        const pathBottom = pathY + 60; // Doubled from 30 to 60

        if (this.player.y < pathTop || this.player.y > pathBottom) {
            this.player.onPath = false;
        } else {
            this.player.onPath = true;
        }
    }

    checkObstacleCollisions() {
        for (const obstacle of this.obstacleManager.obstacles) {
            // Convert obstacle world position to screen position for collision
            const obstacleForCollision = {
                ...obstacle,
                x: obstacle.x - this.scrollX
            };
            const collision = this.player.collidesWith(obstacleForCollision);
            if (collision && !obstacle.hit) {
                const damage = 20; // Flat damage for all obstacles
                console.log('COLLISION DETECTED!', obstacle.type, 'damage:', damage);
                this.addInstability(damage);
                obstacle.hit = true;
            }

            // Check stinger/claw attacks
            if (obstacle.type === 'scorpio' && obstacle.stingerExtended) {
                const stingerCollision = this.checkStingerCollision(obstacle);
                if (stingerCollision && !obstacle.stingerHit) {
                    const stingerDamage = 20;
                    console.log('STINGER COLLISION DETECTED!', 'damage:', stingerDamage);
                    this.addInstability(stingerDamage);
                    obstacle.stingerHit = true;
                }
            }

            if (obstacle.type === 'cancer' && obstacle.clawExtended) {
                const clawCollision = this.checkClawCollision(obstacle);
                if (clawCollision && !obstacle.clawHit) {
                    const clawDamage = 20;
                    console.log('CLAW COLLISION DETECTED!', 'damage:', clawDamage);
                    this.addInstability(clawDamage);
                    obstacle.clawHit = true;
                }
            }
        }

        // Also check arrows from archers
        for (const obstacle of this.obstacleManager.obstacles) {
            if (obstacle.type === 'archer' && obstacle.arrows) {
                for (const arrow of obstacle.arrows) {
                    // Convert arrow world position to screen position for collision
                    const arrowForCollision = {
                        ...arrow,
                        x: arrow.x - this.scrollX
                    };
                    if (this.player.collidesWith(arrowForCollision) && !arrow.hit) {
                        const arrowDamage = 20; // Same flat damage for arrows
                        console.log('ARROW COLLISION DETECTED!', 'damage:', arrowDamage);
                        this.addInstability(arrowDamage);
                        arrow.hit = true;
                    }
                }
            }
        }
    }

    addInstability(amount) {
        this.instability = Math.min(this.maxInstability, this.instability + amount);
    }

    checkStingerCollision(scorpio) {
        const stingerRect = {
            x: (scorpio.stingerX - this.scrollX) - scorpio.stingerBboxWidth / 2,
            y: scorpio.stingerY - scorpio.stingerBboxHeight / 2,
            width: scorpio.stingerBboxWidth,
            height: scorpio.stingerBboxHeight
        };

        const playerRect = {
            x: this.player.x - this.player.playerBboxWidth / 2,
            y: this.player.y - this.player.playerBboxHeight / 2,
            width: this.player.playerBboxWidth,
            height: this.player.playerBboxHeight
        };

        return Physics.checkRectCollision(playerRect, stingerRect);
    }

    checkClawCollision(cancer) {
        const clawRect = {
            x: (cancer.clawX - this.scrollX) - cancer.clawBboxWidth / 2,
            y: cancer.clawY - cancer.clawBboxHeight / 2,
            width: cancer.clawBboxWidth,
            height: cancer.clawBboxHeight
        };

        const playerRect = {
            x: this.player.x - this.player.playerBboxWidth / 2,
            y: this.player.y - this.player.playerBboxHeight / 2,
            width: this.player.playerBboxWidth,
            height: this.player.playerBboxHeight
        };

        return Physics.checkRectCollision(playerRect, clawRect);
    }

    updateInstability(deltaTime) {
        if (!this.player.onPath) {
            this.addInstability(10 * deltaTime); // Reduced from 30 to 10
        } else {
            // Decrease instability when on path
            this.instability = Math.max(0, this.instability - 15 * deltaTime);
        }
    }

    updateUI() {
        const instabilityPercent = (this.instability / this.maxInstability) * 100;
        this.instabilityFill.style.width = instabilityPercent + '%';
        this.scoreElement.textContent = `Distance: ${this.distance} | Segment: ${this.currentSegment}`;
    }

    getPathY(worldX) {
        // Single trapezoid course: steep up -> flat -> steep down
        const centerY = this.canvas.height / 2;

        // Normalize position to 0-1 across entire course
        const normalizedX = Math.max(0, Math.min(1, worldX / this.pathLength));

        if (normalizedX < 0.2) {
            // Steep up section (0 to 20%) - much steeper
            const localProgress = normalizedX / 0.2;
            return centerY + 200 - localProgress * 400; // Goes from bottom to top (steeper)
        } else if (normalizedX < 0.5) {
            // Flat section (20% to 50%)
            return centerY - 200; // Stay at top
        } else {
            // Steep down section (50% to 100%) - much steeper
            const localProgress = (normalizedX - 0.5) / 0.5;
            return centerY - 200 + localProgress * 400; // Goes from top to bottom (steeper)
        }
    }

    updateCurrentSegment() {
        this.previousSegment = this.currentSegment;

        // Get segment directly from current region (which already does the path calculation)
        const region = this.getCurrentRegion();
        if (region === 0) {
            this.currentSegment = 'up';
        } else if (region === 1) {
            this.currentSegment = 'flat';
        } else {
            this.currentSegment = 'down';
        }

        // Clear obstacles when transitioning segments
        if (this.previousSegment !== this.currentSegment) {
            console.log(`Segment transition: ${this.previousSegment} -> ${this.currentSegment}`);
            this.obstacleManager.clearSegmentObstacles(this.previousSegment);
        }
    }

    getCurrentRegion() {
        const currentX = this.scrollX + (this.player ? this.player.x : 100);

        // Path vertices: /--\
        // Up segment:   0 to 20% of pathLength
        // Flat segment: 20% to 50% of pathLength
        // Down segment: 50% to 100% of pathLength
        const upEnd = this.pathLength * 0.2;
        const flatEnd = this.pathLength * 0.5;

        if (currentX < upEnd) {
            return 0; // Up: /
        } else if (currentX < flatEnd) {
            return 1; // Flat: --
        } else {
            return 2; // Down: \
        }
    }

    render() {
        // Clear canvas without background fill since sky/earth images cover everything
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.renderBackground();
        this.renderPath();

        if (this.player) {
            this.player.render(this.ctx);
        }

        if (this.obstacleManager) {
            this.obstacleManager.render(this.ctx, this.scrollX);
        }

        // Render bad ending elements
        if (this.state === 'bad-ending') {
            this.renderBadEndingElements();
        }
    }

    renderBackground() {
        if (this.skyImageLoaded && this.skyImage.complete) {
            // Draw sky image tiled across the full screen (full height and width)
            const imageWidth = this.skyImage.width;
            const imageHeight = this.skyImage.height;

            // Scale to fit full canvas height
            const scaledHeight = this.canvas.height;
            const scaledWidth = imageWidth * (this.canvas.height / imageHeight);

            // Calculate number of tiles needed to cover screen + some extra for scrolling
            const tilesNeeded = Math.ceil(this.canvas.width / scaledWidth) + 2;

            // Start from a position that ensures full coverage with scrolling
            const startX = -scaledWidth - ((this.scrollX % scaledWidth));

            for (let i = 0; i < tilesNeeded; i++) {
                const x = startX + (i * scaledWidth);
                this.ctx.drawImage(this.skyImage, x, 0, scaledWidth, scaledHeight);
            }
        } else {
            // Fallback to gradient background
            const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
            gradient.addColorStop(0, '#87CEEB');    // Light blue
            gradient.addColorStop(0.6, '#FFA500');  // Orange
            gradient.addColorStop(1, '#8B4513');    // Brown earth

            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }

        // Dynamic earth strip based on chariot position relative to path
        this.renderDynamicEarth();
    }

    renderDynamicEarth() {
        // Determine which earth texture to use based on chariot position relative to path
        if (!this.player) {
            // Fallback to forest if player doesn't exist yet
            this.renderForestEarth();
            return;
        }

        const pathY = this.getPathY(this.player.x + this.scrollX);
        const pathTop = pathY - 60;
        const pathBottom = pathY + 60;

        if (this.player.y < pathTop) {
            // Chariot is above path - use ice
            this.renderIceEarth();
        } else if (this.player.y > pathBottom) {
            // Chariot is below path - use fire
            this.renderFireEarth();
        } else {
            // Chariot is on path - use forest
            this.renderForestEarth();
        }
    }

    renderIceEarth() {
        const iceHeight = 160; // Individual height control for ice
        const iceY = this.canvas.height - 80 - 25; // Individual Y position control for ice

        if (this.iceImageLoaded && this.iceImage.complete) {
            const imageWidth = this.iceImage.width;
            const imageHeight = this.iceImage.height;

            const scaledWidth = imageWidth * (iceHeight / imageHeight);
            const tilesNeeded = Math.ceil(this.canvas.width / scaledWidth) + 2;
            const startX = -scaledWidth - ((this.scrollX % scaledWidth));

            for (let i = 0; i < tilesNeeded; i++) {
                const x = startX + (i * scaledWidth);
                this.ctx.drawImage(this.iceImage, x, iceY, scaledWidth, iceHeight);
            }
        }
    }

    renderFireEarth() {
        const fireHeight = 160; // Individual height control for fire
        const fireY = this.canvas.height - 80 - 25; // Individual Y position control for fire

        if (this.fireImageLoaded && this.fireImage.complete) {
            const imageWidth = this.fireImage.width;
            const imageHeight = this.fireImage.height;

            const scaledWidth = imageWidth * (fireHeight / imageHeight);
            const tilesNeeded = Math.ceil(this.canvas.width / scaledWidth) + 2;
            const startX = -scaledWidth - ((this.scrollX % scaledWidth));

            for (let i = 0; i < tilesNeeded; i++) {
                const x = startX + (i * scaledWidth);
                this.ctx.drawImage(this.fireImage, x, fireY, scaledWidth, fireHeight);
            }
        }
    }

    renderForestEarth() {
        const forestHeight = 160; // Individual height control for forest
        const forestY = this.canvas.height - 80 - 50; // Individual Y position control for forest

        if (this.forestImageLoaded && this.forestImage.complete) {
            const imageWidth = this.forestImage.width;
            const imageHeight = this.forestImage.height;

            const scaledWidth = imageWidth * (forestHeight / imageHeight);
            const tilesNeeded = Math.ceil(this.canvas.width / scaledWidth) + 2;
            const startX = -scaledWidth - ((this.scrollX % scaledWidth));

            for (let i = 0; i < tilesNeeded; i++) {
                const x = startX + (i * scaledWidth);
                this.ctx.drawImage(this.forestImage, x, forestY, scaledWidth, forestHeight);
            }
        }
    }

    renderPath() {
        this.ctx.strokeStyle = '#00FF00';
        this.ctx.lineWidth = 80;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';

        this.ctx.beginPath();

        for (let screenX = 0; screenX <= this.canvas.width + 50; screenX += 5) {
            const worldX = screenX + this.scrollX;
            const pathY = this.getPathY(worldX);

            if (screenX === 0) {
                this.ctx.moveTo(screenX, pathY);
            } else {
                this.ctx.lineTo(screenX, pathY);
            }
        }

        this.ctx.stroke();
    }

    renderBadEndingElements() {
        // Render Zeus if descending, in dialogue, or during lightning strike
        if (this.badEndingState === 'zeus-descending' || this.badEndingState === 'zeus-dialogue' || this.badEndingState === 'lightning-strike') {
            if (this.zeusImageLoaded) {
                const zeusWidth = 350;  // Much bigger
                const zeusHeight = 420; // Much bigger
                this.ctx.drawImage(
                    this.zeusImage,
                    this.canvas.width / 2 - zeusWidth / 2,
                    this.zeusY,
                    zeusWidth,
                    zeusHeight
                );
            } else {
                // Fallback Zeus rendering (also bigger)
                this.ctx.fillStyle = '#FFD700';
                this.ctx.fillRect(this.canvas.width / 2 - 125, this.zeusY, 250, 320);
                this.ctx.fillStyle = '#000';
                this.ctx.font = '30px Arial';
                this.ctx.fillText('ZEUS', this.canvas.width / 2 - 45, this.zeusY + 160);
            }
        }

        // Render lightning strike
        if (this.badEndingState === 'lightning-strike' && this.showLightning) {
            if (this.lightningImageLoaded) {
                // Use PNG lightning image - bigger and positioned over player
                const lightningWidth = 200;  // Much bigger lightning
                const lightningHeight = this.canvas.height;
                this.ctx.drawImage(
                    this.lightningImage,
                    this.player.x - lightningWidth / 2,
                    0,
                    lightningWidth,
                    lightningHeight
                );

                // Add flash effect even with PNG
                const flashAlpha = Math.sin(this.lightningTimer * 15) * 0.2 + 0.2;
                this.ctx.fillStyle = `rgba(255, 255, 255, ${flashAlpha})`;
                this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            } else {
                // Fallback lightning rendering
                this.ctx.strokeStyle = '#FFFF00';
                this.ctx.lineWidth = 12;
                this.ctx.beginPath();
                this.ctx.moveTo(this.player.x, 0);
                this.ctx.lineTo(this.player.x + 20, this.canvas.height / 3);
                this.ctx.lineTo(this.player.x - 10, this.canvas.height / 2);
                this.ctx.lineTo(this.player.x + 15, this.canvas.height);
                this.ctx.stroke();

                // Lightning flash effect
                const flashAlpha = Math.sin(this.lightningTimer * 10) * 0.3 + 0.3;
                this.ctx.fillStyle = `rgba(255, 255, 255, ${flashAlpha})`;
                this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            }
        }
    }

    badEnding() {
        console.log('Bad ending triggered - freezing game');
        this.state = 'bad-ending';
        this.badEndingState = 'freeze';

        // Freeze all movement by setting velocities to zero
        if (this.player) {
            this.player.velocity.x = 0;
            this.player.velocity.y = 0;
        }

        // Start bad ending sequence
        console.log('Setting timeout for Zeus descent');
        setTimeout(() => {
            console.log('Timeout completed, starting Zeus descent');
            this.badEndingState = 'zeus-descending';
            this.zeusY = -200; // Reset Zeus position
        }, 1000); // Wait 1 second then Zeus starts descending
    }

    goodEnding() {
        console.log('Good ending triggered - player reached the end!');
        this.state = 'good-ending';

        cutsceneManager.startGoodEnding(() => {
            // Good ending finished
        });
    }

    restart() {
        // Stop the game loop by changing state
        this.state = 'menu';

        // Clear all key states to prevent stuck keys
        this.keys = {};

        // Reset all game state
        this.scrollX = 0;
        this.distance = 0;
        this.instability = 0;
        this.lastTime = 0; // Reset timing

        // Reset bad ending state
        this.badEndingState = null;
        this.zeusY = -200;
        this.showLightning = false;
        this.lightningTimer = 0;

        // Reset player position if it exists
        if (this.player) {
            const startY = this.canvas.height / 2; // Middle of screen
            this.player.reset(100, startY);
        }

        // Reset obstacle manager if it exists
        if (this.obstacleManager) {
            this.obstacleManager.reset();
        }

        // Update UI to reflect reset values
        this.updateUI();

        // Clear canvas to remove any thunder effects
        this.ctx.fillStyle = '#001122';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.showMenu();
    }
}

let game;

window.addEventListener('load', () => {
    game = new Game();
});