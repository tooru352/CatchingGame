const FALLING_OBJECT_COLOR = "#facc15";
const FALLING_OBJECT_DARK_COLOR = "#ca8a04";

class FallingObject extends GameObject {
    constructor(context, x, y, size, speed, frameIndex = 0) {
        super(context, x, y, size, size, 0, speed);
        this.caught = false;
        this.frameIndex = frameIndex;
    }

    update(secondsPassed) {
        // TODO: Move the object downward.
        // Hint: call super.update(secondsPassed).
        super.update(secondsPassed);
    }

    draw() {
        let numColumns = ASSETS.fruitColumns;
        let numRows = ASSETS.fruitRows;
        let frameWidth = ASSETS.fruitSheet.width / numColumns;
        let frameHeight = ASSETS.fruitSheet.height / numRows;

        let column = this.frameIndex % numColumns;
        let row = Math.floor(this.frameIndex / numColumns);

        const sx = column * frameWidth;
        const sy = row * frameHeight;

        this.context.drawImage(
            ASSETS.fruitSheet,
            sx,
            sy,
            frameWidth,
            frameHeight,
            this.x,
            this.y,
            this.width,
            this.height
        );
    }

    isOffScreen(boardHeight) {
        // TODO: Return true when the object is below the canvas.
        if (this.y > boardHeight) {
            return true;
        }
        return false;
    }
}
