const OBSTACLE_COLOR = "#fb7185";
const OBSTACLE_DARK_COLOR = "#be123c";

class Obstacle extends GameObject {
    constructor(context, x, y, width, height, speed) {
        super(context, x, y, width, height, 0, speed);
        this.caught = false;
    }

    update(secondsPassed) {
        super.update(secondsPassed);
    }

    draw() {
        this.context.drawImage(
            ASSETS.bomb,
            this.x,
            this.y,
            this.width,
            this.height
        );
    }

    isOffScreen(boardHeight) {
        // TODO: Return true when the obstacle is below the canvas.
        if (this.y > boardHeight) {
            return true;
        }
        return false;
    }
}
