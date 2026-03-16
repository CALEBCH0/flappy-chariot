class Player {
    constructor(x, y) {
        this.position = new Vector2(x, y);
        this.velocity = new Vector2(0, 0);
        this.x = x;
        this.y = y;
        this.width = 130;  // Match visual chariot size exactly
        this.height = 90; // Match visual chariot size exactly
        this.onPath = true;

        this.acceleration = 800;
        this.maxSpeed = 300;
        this.spacePressed = false; // Track space key state

        // Adjustable player hitbox variables
        this.playerBboxWidth = 120; // Adjustable player hitbox width
        this.playerBboxHeight = 60; // Adjustable player hitbox height

        // Load chariot image
        this.image = new Image();
        this.image.src = './resources/chariot.png'; // Changed to relative path
        this.imageLoaded = false;

        this.image.onload = () => {
            this.imageLoaded = true;
            console.log('Chariot image loaded successfully');
        };

        this.image.onerror = () => {
            console.log('Failed to load chariot image, using fallback');
        };
    }

    reset(x, y) {
        this.position.x = x;
        this.position.y = y;
        this.velocity.x = 0;
        this.velocity.y = 0;
        this.x = x;
        this.y = y;
        this.onPath = true;
        this.spacePressed = false; // Reset space key state
    }

    update(deltaTime, keys) {
        this.handleInput(keys);
        this.applyPhysics(deltaTime);
        this.constrainToScreen();
    }

    handleInput(keys) {
        // Flappy bird style - space key to "jump" upward
        const spaceCurrentlyPressed = keys[' '] || keys['Space'];

        if (spaceCurrentlyPressed && !this.spacePressed) {
            // Space was just pressed (not held down)
            this.velocity.y = -350; // Jump velocity (negative is up)
        }

        this.spacePressed = spaceCurrentlyPressed; // Update state for next frame
    }

    applyPhysics(deltaTime) {
        // Apply constant downward gravity
        Physics.applyGravity(this, deltaTime, 600);

        // No horizontal drag, minimal vertical drag
        Physics.applyDrag(this, deltaTime, 0.99);

        // Limit velocities
        this.velocity.x = Math.max(-this.maxSpeed, Math.min(this.maxSpeed, this.velocity.x));
        this.velocity.y = Math.max(-800, Math.min(800, this.velocity.y)); // Allow faster fall/jump

        Physics.updatePosition(this, deltaTime);
    }

    constrainToScreen() {
        const canvas = game.canvas;
        Physics.clampPosition(this,
            this.width / 2,
            canvas.width - this.width / 2,
            this.height / 2,
            canvas.height - this.height / 2
        );
    }

    collidesWith(obstacle) {
        const playerRect = {
            x: this.x - this.playerBboxWidth / 2,
            y: this.y - this.playerBboxHeight / 2,
            width: this.playerBboxWidth,
            height: this.playerBboxHeight
        };

        if (obstacle.shape === 'circle') {
            return Physics.checkCircleRectCollision(obstacle, playerRect);
        } else {
            // Use bbox variables for collision detection
            let bboxWidth, bboxHeight;
            switch(obstacle.type) {
                case 'taurus':
                    bboxWidth = obstacle.taurusBboxWidth;
                    bboxHeight = obstacle.taurusBboxHeight;
                    break;
                case 'archer':
                    bboxWidth = obstacle.archerBboxWidth;
                    bboxHeight = obstacle.archerBboxHeight;
                    break;
                case 'leo':
                    bboxWidth = obstacle.leoBboxWidth;
                    bboxHeight = obstacle.leoBboxHeight;
                    break;
                case 'scorpio':
                    bboxWidth = obstacle.scorpioBboxWidth;
                    bboxHeight = obstacle.scorpioBboxHeight;
                    break;
                case 'cancer':
                    bboxWidth = obstacle.cancerBboxWidth;
                    bboxHeight = obstacle.cancerBboxHeight;
                    break;
                case 'arrow':
                    bboxWidth = obstacle.arrowBboxWidth;
                    bboxHeight = obstacle.arrowBboxHeight;
                    break;
                default:
                    bboxWidth = obstacle.width;
                    bboxHeight = obstacle.height;
            }

            const obstacleRect = {
                x: obstacle.x - bboxWidth / 2,
                y: obstacle.y - bboxHeight / 2,
                width: bboxWidth,
                height: bboxHeight
            };
            return Physics.checkRectCollision(playerRect, obstacleRect);
        }
    }

    render(ctx) {
        ctx.save();

        if (this.imageLoaded) {
            // Draw chariot image - bigger size
            const imgWidth = 130;
            const imgHeight = 90;

            ctx.drawImage(
                this.image,
                this.x - imgWidth / 2,
                this.y - imgHeight / 2,
                imgWidth,
                imgHeight
            );
        } else {
            // Fallback to original rectangle rendering
            ctx.translate(this.x, this.y);

            // Chariot body
            ctx.fillStyle = this.onPath ? '#FFD700' : '#FF6B6B';
            ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

            // Chariot details
            ctx.fillStyle = '#B8860B';
            ctx.fillRect(-this.width / 2 + 2, -this.height / 2 + 2, this.width - 4, 4);
            ctx.fillRect(-this.width / 2 + 2, this.height / 2 - 6, this.width - 4, 4);

            // Wheels
            ctx.fillStyle = '#8B4513';
            ctx.beginPath();
            ctx.arc(-this.width / 3, this.height / 2 + 5, 6, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.arc(this.width / 3, this.height / 2 + 5, 6, 0, Math.PI * 2);
            ctx.fill();

            // Phaethon (simple figure)
            ctx.fillStyle = '#FDBCB4';
            ctx.fillRect(-3, -this.height / 2 - 8, 6, 8);
        }

        // Debug: Draw collision bounding box
        if (game && game.debug) {
            ctx.strokeStyle = '#00FF00';
            ctx.lineWidth = 2;
            ctx.strokeRect(this.x - this.playerBboxWidth / 2, this.y - this.playerBboxHeight / 2, this.playerBboxWidth, this.playerBboxHeight);
        }

        ctx.restore();
    }
}