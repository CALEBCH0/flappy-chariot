class Obstacle {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.hit = false;
        this.active = true;
        this.age = 0;

        this.setupByType();
    }

    setupByType() {
        switch (this.type) {
            case 'taurus':
                this.width = 120;  // Match visual image size exactly
                this.height = 60;  // Match visual image size exactly
                this.speed = 250;
                this.color = '#8B4513';
                this.shape = 'rect';
                this.taurusBboxWidth = 90; // Adjustable taurus hitbox width
                this.taurusBboxHeight = 40; // Adjustable taurus hitbox height

                // Load taurus image
                this.image = new Image();
                this.image.src = './resources/taurus.png';
                this.imageLoaded = false;

                this.image.onload = () => {
                    this.imageLoaded = true;
                    console.log('Taurus image loaded successfully');
                };

                this.image.onerror = () => {
                    console.log('Failed to load taurus image, using fallback');
                };
                break;

            case 'archer':
                this.width = 60;  // Match visual image size exactly
                this.height = 80; // Match visual image size exactly
                this.speed = 0;
                this.color = '#4B0082';
                this.shape = 'rect';
                this.shootTimer = 0;
                this.arrows = [];
                this.archerBboxWidth = 60; // Adjustable archer hitbox width
                this.archerBboxHeight = 80; // Adjustable archer hitbox height

                // Load archer image
                this.image = new Image();
                this.image.src = './resources/archer.png';
                this.imageLoaded = false;

                this.image.onload = () => {
                    this.imageLoaded = true;
                    console.log('Archer image loaded successfully');
                };

                this.image.onerror = () => {
                    console.log('Failed to load archer image, using fallback');
                };
                break;

            case 'leo':
                this.width = 100; // Match visual image size exactly
                this.height = 80; // Match visual image size exactly
                this.speed = 300;
                this.color = '#FF8C00';
                this.shape = 'rect';
                this.leoBboxWidth = 80; // Adjustable leo hitbox width
                this.leoBboxHeight = 60; // Adjustable leo hitbox height

                // Load leo image
                this.image = new Image();
                this.image.src = './resources/leo.png';
                this.imageLoaded = false;

                this.image.onload = () => {
                    this.imageLoaded = true;
                    console.log('Leo image loaded successfully');
                };

                this.image.onerror = () => {
                    console.log('Failed to load leo image, using fallback');
                };
                break;

            case 'scorpio':
                this.width = 250; // Large size
                this.height = 195; // Proportional height (250 * 0.78)
                this.speed = 0;
                this.color = '#800080';
                this.shape = 'rect';
                this.attackTimer = 0;
                this.isAttacking = false;
                this.scorpioBboxWidth = 250; // Adjustable scorpio hitbox width
                this.scorpioBboxHeight = 195; // Adjustable scorpio hitbox height
                this.stingerExtended = false;
                this.stingerX = this.x; // Stinger position
                this.stingerRetractTimer = 0;
                this.stingerBboxWidth = 400; // Adjustable stinger hitbox width
                this.stingerBboxHeight = 30; // Adjustable stinger hitbox height

                // Load scorpio image
                this.image = new Image();
                this.image.src = './resources/scorpio.png';
                this.imageLoaded = false;

                this.image.onload = () => {
                    this.imageLoaded = true;
                    console.log('Scorpio image loaded successfully');
                };

                this.image.onerror = () => {
                    console.log('Failed to load scorpio image, using fallback');
                };

                // Load stinger image
                this.stingerImage = new Image();
                this.stingerImage.src = './resources/stinger.png';
                this.stingerImageLoaded = false;

                this.stingerImage.onload = () => {
                    this.stingerImageLoaded = true;
                    console.log('Stinger image loaded successfully');
                };

                this.stingerImage.onerror = () => {
                    console.log('Failed to load stinger image, using fallback');
                };
                break;

            case 'cancer':
                this.width = 250; // Large size
                this.height = 188; // Proportional height (250 * 0.75)
                this.speed = 0;
                this.color = '#FF4500';
                this.shape = 'rect';
                this.attackTimer = 0;
                this.isAttacking = false;
                this.cancerBboxWidth = 250; // Adjustable cancer hitbox width
                this.cancerBboxHeight = 188; // Adjustable cancer hitbox height
                this.clawExtended = false;
                this.clawX = this.x; // Claw position
                this.clawRetractTimer = 0;
                this.clawBboxWidth = 400; // Adjustable claw hitbox width
                this.clawBboxHeight = 30; // Adjustable claw hitbox height

                // Load cancer image
                this.image = new Image();
                this.image.src = './resources/cancer.png';
                this.imageLoaded = false;

                this.image.onload = () => {
                    this.imageLoaded = true;
                    console.log('Cancer image loaded successfully');
                };

                this.image.onerror = () => {
                    console.log('Failed to load cancer image, using fallback');
                };

                // Load claw image
                this.clawImage = new Image();
                this.clawImage.src = './resources/claw.png';
                this.clawImageLoaded = false;

                this.clawImage.onload = () => {
                    this.clawImageLoaded = true;
                    console.log('Claw image loaded successfully');
                };

                this.clawImage.onerror = () => {
                    console.log('Failed to load claw image, using fallback');
                };
                break;

            case 'arrow':
                this.width = 96; // Width for arrow image (32 * 3)
                this.height = 48; // Height for arrow image (16 * 3)
                this.radius = 24; // Keep radius for collision detection (8 * 3)
                this.speed = 400;
                this.color = '#8B4513';
                this.shape = 'rect'; // Change to rect for image rendering
                this.velocity = new Vector2(0, 0);
                this.arrowBboxWidth = 80; // Adjustable arrow hitbox width
                this.arrowBboxHeight = 15; // Adjustable arrow hitbox height

                // Load arrow image
                this.image = new Image();
                this.image.src = './resources/arrow.png';
                this.imageLoaded = false;

                this.image.onload = () => {
                    this.imageLoaded = true;
                    console.log('Arrow image loaded successfully');
                };

                this.image.onerror = () => {
                    console.log('Failed to load arrow image, using fallback');
                };
                break;
        }
    }

    update(deltaTime, scrollX, player) {
        this.age += deltaTime;

        switch (this.type) {
            case 'taurus':
                this.x -= this.speed * deltaTime;
                break;

            case 'archer':
                // Archer stays stationary at right edge - move right at scroll speed
                this.x += 200 * deltaTime; // Move right at same speed as scroll
                this.shootTimer += deltaTime;
                if (this.shootTimer > 0.8) { // Faster shooting (was 1.5)
                    this.shootArrow(player);
                    this.shootTimer = 0;
                }
                this.updateArrows(deltaTime);
                break;

            case 'leo':
                this.x -= this.speed * deltaTime;
                break;

            case 'scorpio':
                // Scorpio stays stationary at right edge - move right at scroll speed
                this.x += 200 * deltaTime; // Move right at same speed as scroll

                // Stinger attack logic
                this.attackTimer += deltaTime;
                if (!this.stingerExtended && this.attackTimer > 2) {
                    // Start stinger attack - spawn stinger from scorpio's position
                    this.stingerExtended = true;
                    this.stingerStartX = this.x - 125; // Start at scorpio body edge
                    this.stingerX = this.stingerStartX; // Current position
                    this.stingerEndX = this.stingerStartX - 400; // Punch distance
                    const minY = 50; // Top of screen
                    const maxY = game.canvas.height / 2; // Middle of screen
                    this.stingerY = minY + Math.random() * (maxY - minY);
                    this.stingerRetracting = false;
                    this.stingerHit = false; // Reset hit flag for new attack
                    this.attackTimer = 0;
                }

                if (this.stingerExtended) {
                    if (!this.stingerRetracting) {
                        // Extend stinger forward like a punch
                        this.stingerX -= 800 * deltaTime; // Fast punch forward
                        // Start retracting when it reaches max extension
                        if (this.stingerX <= this.stingerEndX) {
                            this.stingerRetracting = true;
                        }
                    } else {
                        // Retract stinger back to starting position
                        this.stingerX += 800 * deltaTime; // Fast retraction
                        // Fully retracted when back at starting position
                        if (this.stingerX >= this.stingerStartX) {
                            this.stingerExtended = false;
                            this.stingerRetracting = false;
                        }
                    }
                }
                break;

            case 'cancer':
                // Cancer stays stationary at right edge - move right at scroll speed
                this.x += 200 * deltaTime; // Move right at same speed as scroll

                // Claw attack logic
                this.attackTimer += deltaTime;
                if (!this.clawExtended && this.attackTimer > 2.5) {
                    // Start claw attack - spawn claw from cancer's position
                    this.clawExtended = true;
                    this.clawStartX = this.x - 125; // Start at cancer body edge
                    this.clawX = this.clawStartX; // Current position
                    this.clawEndX = this.clawStartX - 400; // Punch distance
                    const minY = game.canvas.height / 2; // Middle of screen
                    const maxY = game.canvas.height - 120; // Bottom minus earth strip
                    this.clawY = minY + Math.random() * (maxY - minY);
                    this.clawRetracting = false;
                    this.clawHit = false; // Reset hit flag for new attack
                    this.attackTimer = 0;
                }

                if (this.clawExtended) {
                    if (!this.clawRetracting) {
                        // Extend claw forward like a punch
                        this.clawX -= 800 * deltaTime; // Fast punch forward
                        // Start retracting when it reaches max extension
                        if (this.clawX <= this.clawEndX) {
                            this.clawRetracting = true;
                        }
                    } else {
                        // Retract claw back to starting position
                        this.clawX += 800 * deltaTime; // Fast retraction
                        // Fully retracted when back at starting position
                        if (this.clawX >= this.clawStartX) {
                            this.clawExtended = false;
                            this.clawRetracting = false;
                        }
                    }
                }
                break;

            case 'arrow':
                this.x += this.velocity.x * deltaTime;
                this.y += this.velocity.y * deltaTime;
                break;
        }

        // Remove obstacles only when they're way off the left side of the screen
        // Use scrollX to determine screen position
        const screenX = this.x - scrollX;
        if (screenX < -200) {  // Off left side of screen by 200px
            this.active = false;
        }
    }

    shootArrow(player) {
        const angle = Math.atan2(
            player.y - this.y,
            player.x - this.x
        ) + (Math.random() - 0.5) * 0.5; // Add some randomness

        const arrow = new Obstacle(this.x, this.y, 'arrow');
        arrow.velocity.x = Math.cos(angle) * arrow.speed;
        arrow.velocity.y = Math.sin(angle) * arrow.speed;

        this.arrows.push(arrow);
    }

    updateArrows(deltaTime) {
        for (let i = this.arrows.length - 1; i >= 0; i--) {
            const arrow = this.arrows[i];
            arrow.update(deltaTime, 0, null);

            if (!arrow.active) {
                this.arrows.splice(i, 1);
            }
        }
    }

    render(ctx, scrollX) {
        const screenX = this.x - scrollX;

        if (this.hit) {
            ctx.globalAlpha = 0.5;
        }

        ctx.fillStyle = this.color;

        switch (this.type) {
            case 'taurus':
                this.renderTaurus(ctx, screenX);
                break;

            case 'archer':
                this.renderArcher(ctx, screenX);
                this.renderArrows(ctx, scrollX);
                break;

            case 'leo':
                this.renderLeo(ctx, screenX);
                break;

            case 'scorpio':
                this.renderScorpio(ctx, screenX);
                break;

            case 'cancer':
                this.renderCancer(ctx, screenX);
                break;

            case 'arrow':
                this.renderArrow(ctx, screenX);
                break;
        }

        // Debug: Draw collision bounding box
        if (game && game.debug) {
            ctx.strokeStyle = '#FF0000';
            ctx.lineWidth = 2;

            // Use bbox variables for each obstacle type
            let bboxWidth, bboxHeight;
            switch(this.type) {
                case 'taurus':
                    bboxWidth = this.taurusBboxWidth;
                    bboxHeight = this.taurusBboxHeight;
                    break;
                case 'archer':
                    bboxWidth = this.archerBboxWidth;
                    bboxHeight = this.archerBboxHeight;
                    break;
                case 'leo':
                    bboxWidth = this.leoBboxWidth;
                    bboxHeight = this.leoBboxHeight;
                    break;
                case 'scorpio':
                    bboxWidth = this.scorpioBboxWidth;
                    bboxHeight = this.scorpioBboxHeight;
                    break;
                case 'cancer':
                    bboxWidth = this.cancerBboxWidth;
                    bboxHeight = this.cancerBboxHeight;
                    break;
                case 'arrow':
                    bboxWidth = this.arrowBboxWidth;
                    bboxHeight = this.arrowBboxHeight;
                    break;
                default:
                    bboxWidth = this.width;
                    bboxHeight = this.height;
            }

            if (this.shape === 'circle') {
                ctx.beginPath();
                ctx.arc(screenX, this.y, this.radius, 0, Math.PI * 2);
                ctx.stroke();
            } else {
                ctx.strokeRect(screenX - bboxWidth / 2, this.y - bboxHeight / 2, bboxWidth, bboxHeight);
            }
        }

        ctx.globalAlpha = 1;
    }

    renderTaurus(ctx, screenX) {
        if (this.imageLoaded) {
            // Draw taurus image
            const imgWidth = 120;
            const imgHeight = 60;

            ctx.drawImage(
                this.image,
                screenX - imgWidth / 2,
                this.y - imgHeight / 2,
                imgWidth,
                imgHeight
            );
        } else {
            // Fallback to rectangle rendering
            ctx.fillRect(screenX - this.width / 2, this.y - this.height / 2, this.width, this.height);

            // Horns
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(screenX - this.width / 2 - 5, this.y - this.height / 2, 8, 8);
            ctx.fillRect(screenX + this.width / 2 - 3, this.y - this.height / 2, 8, 8);

            // Eyes
            ctx.fillStyle = '#FF0000';
            ctx.fillRect(screenX - 8, this.y - 5, 4, 4);
            ctx.fillRect(screenX + 4, this.y - 5, 4, 4);
        }
    }

    renderArcher(ctx, screenX) {
        if (this.imageLoaded) {
            // Draw archer image
            const imgWidth = 180;
            const imgHeight = 240;

            ctx.drawImage(
                this.image,
                screenX - imgWidth / 2,
                this.y - imgHeight / 2,
                imgWidth,
                imgHeight
            );
        } else {
            // Fallback to rectangle rendering
            ctx.fillRect(screenX - this.width / 2, this.y - this.height / 2, this.width, this.height);

            // Bow
            ctx.strokeStyle = '#8B4513';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(screenX + this.width / 2, this.y, 15, -Math.PI / 2, Math.PI / 2);
            ctx.stroke();
        }
    }

    renderArrows(ctx, scrollX) {
        for (const arrow of this.arrows) {
            arrow.render(ctx, scrollX);
        }
    }

    renderLeo(ctx, screenX) {
        if (this.imageLoaded) {
            // Draw leo image
            const imgWidth = 100;
            const imgHeight = 80;

            ctx.drawImage(
                this.image,
                screenX - imgWidth / 2,
                this.y - imgHeight / 2,
                imgWidth,
                imgHeight
            );
        } else {
            // Fallback to rectangle rendering
            ctx.fillStyle = this.color; // Use leo's orange color
            ctx.fillRect(screenX - this.width / 2, this.y - this.height / 2, this.width, this.height);

            // Mane
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(screenX, this.y - this.height / 2, 20, 0, Math.PI * 2);
            ctx.fill();

            // Eyes
            ctx.fillStyle = '#FF0000';
            ctx.fillRect(screenX - 6, this.y - 8, 3, 3);
            ctx.fillRect(screenX + 3, this.y - 8, 3, 3);
        }
    }

    renderScorpio(ctx, screenX) {
        if (this.imageLoaded) {
            // Draw scorpio image
            ctx.drawImage(
                this.image,
                screenX - this.width / 2,
                this.y - this.height / 2,
                this.width,
                this.height
            );
        } else {
            // Fallback to rectangle rendering
            ctx.fillStyle = this.color;
            ctx.fillRect(screenX - this.width / 2, this.y - this.height / 2, this.width, this.height);
        }

        // Render stinger attack
        if (this.stingerExtended) {
            const stingerScreenX = this.stingerX - game.scrollX;

            if (this.stingerImageLoaded) {
                // Draw stinger PNG image - much bigger
                const stingerWidth = 400;
                const stingerHeight = 200;
                ctx.drawImage(
                    this.stingerImage,
                    stingerScreenX - stingerWidth / 2,
                    this.stingerY - stingerHeight / 2,
                    stingerWidth,
                    stingerHeight
                );
            } else {
                // Fallback to rectangle
                ctx.fillStyle = '#FF0000';
                ctx.fillRect(stingerScreenX - 100, this.stingerY - 40, 200, 80);
            }

            // Debug: Draw stinger collision box if debug enabled
            if (game && game.debug) {
                ctx.strokeStyle = '#FFFF00';
                ctx.lineWidth = 2;
                ctx.strokeRect(
                    stingerScreenX - this.stingerBboxWidth / 2,
                    this.stingerY - this.stingerBboxHeight / 2,
                    this.stingerBboxWidth,
                    this.stingerBboxHeight
                );
            }
        }
    }

    renderCancer(ctx, screenX) {
        if (this.imageLoaded) {
            // Draw cancer image
            ctx.drawImage(
                this.image,
                screenX - this.width / 2,
                this.y - this.height / 2,
                this.width,
                this.height
            );
        } else {
            // Fallback to rectangle rendering
            ctx.fillStyle = this.color;
            ctx.fillRect(screenX - this.width / 2, this.y - this.height / 2, this.width, this.height);
        }

        // Render claw attack
        if (this.clawExtended) {
            const clawScreenX = this.clawX - game.scrollX;

            if (this.clawImageLoaded) {
                // Draw claw PNG image - much bigger
                const clawWidth = 400;
                const clawHeight = 200;
                ctx.drawImage(
                    this.clawImage,
                    clawScreenX - clawWidth / 2,
                    this.clawY - clawHeight / 2,
                    clawWidth,
                    clawHeight
                );
            } else {
                // Fallback to rectangle
                ctx.fillStyle = '#FF4500';
                ctx.fillRect(clawScreenX - 200, this.clawY - 100, 400, 200);
            }

            // Debug: Draw claw collision box if debug enabled
            if (game && game.debug) {
                ctx.strokeStyle = '#FFFF00';
                ctx.lineWidth = 2;
                ctx.strokeRect(
                    clawScreenX - this.clawBboxWidth / 2,
                    this.clawY - this.clawBboxHeight / 2,
                    this.clawBboxWidth,
                    this.clawBboxHeight
                );
            }
        }
    }

    renderArrow(ctx, screenX) {
        if (this.imageLoaded) {
            // Draw arrow image without rotation - PNG is already oriented correctly
            ctx.drawImage(
                this.image,
                screenX - this.width / 2,
                this.y - this.height / 2,
                this.width,
                this.height
            );
        } else {
            // Fallback to circle with tip
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(screenX, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();

            // Arrow tip
            const angle = Math.atan2(this.velocity.y, this.velocity.x);
            ctx.save();
            ctx.translate(screenX, this.y);
            ctx.rotate(angle);
            ctx.fillStyle = '#654321';
            ctx.fillRect(this.radius, -12, 48, 24); // 3x bigger arrow tip size
            ctx.restore();
        }
    }
}

class ObstacleManager {
    constructor() {
        this.obstacles = [];
        this.spawnTimer = 0;
        this.lastSpawnX = 0;
        this.hasStationaryObstacle = false; // Track if stationary obstacle exists
    }

    reset() {
        this.obstacles = [];
        this.spawnTimer = 0;
        this.lastSpawnX = 0;
        this.hasStationaryObstacle = false;
        this.segmentObstacles = {
            up: [],
            flat: [],
            down: []
        };
    }

    clearSegmentObstacles(segment) {
        console.log(`Clearing ${segment} segment obstacles`);
        for (let i = this.obstacles.length - 1; i >= 0; i--) {
            const obstacle = this.obstacles[i];
            if (this.getObstacleSegment(obstacle.type) === segment) {
                console.log(`Removing ${obstacle.type} from ${segment} segment`);
                this.obstacles.splice(i, 1);
            }
        }
        this.hasStationaryObstacle = false; // Reset for next segment
    }

    getObstacleSegment(type) {
        switch (type) {
            case 'taurus': return 'up';
            case 'archer':
            case 'leo': return 'flat';
            case 'scorpio':
            case 'cancer': return 'down';
            default: return 'up';
        }
    }

    update(deltaTime, scrollX) {
        this.spawnTimer += deltaTime;

        // Use segment-based spawning
        const currentSegment = game.currentSegment;

        if (currentSegment === 'up') {
            // Spawn taurus obstacles regularly
            if (this.spawnTimer > 0.8 && scrollX > this.lastSpawnX + 150) {
                this.spawnObstacle(scrollX, 'taurus');
                this.spawnTimer = 0;
                this.lastSpawnX = scrollX;
            }
        } else if (currentSegment === 'flat') {
            // Spawn one archer and leos
            if (!this.hasStationaryObstacle) {
                this.spawnObstacle(scrollX, 'archer');
                this.hasStationaryObstacle = true;
                console.log('Spawned archer for flat segment');
            }
            // Spawn leos periodically
            if (this.spawnTimer > 1.2 && scrollX > this.lastSpawnX + 200) {
                this.spawnObstacle(scrollX, 'leo');
                this.spawnTimer = 0;
                this.lastSpawnX = scrollX;
            }
        } else if (currentSegment === 'down') {
            // Spawn both scorpio and cancer
            if (!this.hasStationaryObstacle) {
                // Spawn scorpio first
                this.spawnObstacle(scrollX, 'scorpio');
                // Spawn cancer at same X position as scorpio
                this.spawnObstacle(scrollX, 'cancer');
                this.hasStationaryObstacle = true;
                console.log('Spawned scorpio and cancer for down segment');
            }
        }

        for (let i = this.obstacles.length - 1; i >= 0; i--) {
            const obstacle = this.obstacles[i];
            obstacle.update(deltaTime, scrollX, game.player);

            if (!obstacle.active) {
                // If a stationary obstacle is removed, allow spawning again
                if (obstacle.type === 'archer' || obstacle.type === 'scorpio' || obstacle.type === 'cancer') {
                    this.hasStationaryObstacle = false;
                }
                this.obstacles.splice(i, 1);
            }
        }
    }

    spawnObstacle(scrollX, obstacleType) {
        let spawnX, spawnY;

        switch (obstacleType) {
            case 'taurus':
                spawnX = scrollX + game.canvas.width + 50;
                // Spawn across full screen height minus image size and earth strip
                const earthHeight1 = 80;
                const taurusImageHeight = 60;
                const taurusMinY = taurusImageHeight / 2; // Top boundary (half image height)
                const taurusMaxY = game.canvas.height - earthHeight1 - taurusImageHeight / 2; // Bottom boundary
                spawnY = taurusMinY + Math.random() * (taurusMaxY - taurusMinY);
                break;

            case 'archer':
                spawnX = scrollX + game.canvas.width - 100; // Near right edge
                spawnY = game.canvas.height / 2; // Center vertically
                break;

            case 'leo':
                spawnX = scrollX + game.canvas.width + 50;
                // Spawn across full screen height minus image size and earth strip
                const earthHeight2 = 80;
                const leoImageHeight = 80;
                const leoMinY = leoImageHeight / 2; // Top boundary (half image height)
                const leoMaxY = game.canvas.height - earthHeight2 - leoImageHeight / 2; // Bottom boundary
                spawnY = leoMinY + Math.random() * (leoMaxY - leoMinY);
                break;

            case 'scorpio':
                spawnX = scrollX + game.canvas.width - 100; // Near right edge
                spawnY = game.canvas.height / 2 - 100; // Upper area
                break;

            case 'cancer':
                spawnX = scrollX + game.canvas.width - 100; // Near right edge
                spawnY = game.canvas.height / 2 + 50; // Lower area
                break;
        }

        console.log('Spawning obstacle:', obstacleType, 'at X:', spawnX, 'Y:', spawnY);

        const obstacle = new Obstacle(spawnX, spawnY, obstacleType);
        this.obstacles.push(obstacle);
    }

    render(ctx, scrollX) {
        for (const obstacle of this.obstacles) {
            obstacle.render(ctx, scrollX);
        }
    }
}