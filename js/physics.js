class Vector2 {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }

    add(other) {
        this.x += other.x;
        this.y += other.y;
        return this;
    }

    scale(scalar) {
        this.x *= scalar;
        this.y *= scalar;
        return this;
    }

    length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    normalize() {
        const len = this.length();
        if (len > 0) {
            this.x /= len;
            this.y /= len;
        }
        return this;
    }

    copy() {
        return new Vector2(this.x, this.y);
    }

    static distance(v1, v2) {
        const dx = v2.x - v1.x;
        const dy = v2.y - v1.y;
        return Math.sqrt(dx * dx + dy * dy);
    }
}

class Physics {
    static applyGravity(entity, deltaTime, gravity = 400) {
        entity.velocity.y += gravity * deltaTime;
    }

    static applyDrag(entity, deltaTime, dragCoefficient = 0.98) {
        entity.velocity.scale(Math.pow(dragCoefficient, deltaTime * 60));
    }

    static updatePosition(entity, deltaTime) {
        entity.position.add(new Vector2(
            entity.velocity.x * deltaTime,
            entity.velocity.y * deltaTime
        ));

        entity.x = entity.position.x;
        entity.y = entity.position.y;
    }

    static clampPosition(entity, minX, maxX, minY, maxY) {
        entity.position.x = Math.max(minX, Math.min(maxX, entity.position.x));
        entity.position.y = Math.max(minY, Math.min(maxY, entity.position.y));
        entity.x = entity.position.x;
        entity.y = entity.position.y;
    }

    static checkRectCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }

    static checkCircleCollision(circle1, circle2) {
        const dx = circle1.x - circle2.x;
        const dy = circle1.y - circle2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < (circle1.radius + circle2.radius);
    }

    static checkCircleRectCollision(circle, rect) {
        const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.width));
        const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.height));

        const dx = circle.x - closestX;
        const dy = circle.y - closestY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        return distance < circle.radius;
    }
}