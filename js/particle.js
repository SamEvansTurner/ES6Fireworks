

export class Particle {

    constructor(x, y, radius, screenWidth, screenHeight, xVel, yVel, gravity, resistance, trailLen) {
        this.x = x;
        this.y = y;
        this.radius = radius;

        this.gravity = gravity;
        this.resistance = resistance;
        this.trailLen = trailLen
        this.xVel = xVel;
        this.yVel = yVel;

        this.xAccel = 0;
        this.yAccel = 0;
        this.xtVel = 0;
        this.ytVel = 0;

        this.maxX = screenWidth;
        this.maxY = screenHeight;

        //percentage of the trail to show
        //used to fix the weird ugliness in the first few frames
        this.trailPct = 0;
        //time until the trail len is at full value (seconds)
        this.fullTrailLen = 0.5;

        this.positions = [];
        this.positions.push({x: this.x, y: this.y});
        this.positions.push({x: this.x, y: this.y});
    }

    remove() {
        return (
            this.x < 0 ||
            this.x > this.maxX ||
            this.y < 0 ||
            this.y > this.maxY //||
            //Math.sqrt(Math.pow(this.xVel, 2) + Math.pow(this.yVel, 2)) < 0.05
        )
    }

    update(delta) {
        this.xtVel = this.xVel
        this.ytVel = this.yVel
        this.yAccel = this.gravity;
        this.xVel += (this.xAccel) * delta;
        this.yVel += (this.yAccel) * delta;
        this.xVel *= this.resistance;
        this.yVel *= this.resistance;
        this.x += (this.xtVel + this.xVel) * 0.5 * delta;
        this.y += (this.ytVel + this.yVel) * 0.5 * delta;
        this.trailPct += (delta / this.fullTrailLen)
        if (this.trailPct > 1) {
            this.trailPct = 1;
        }
        this.positions[0] = {x: this.x, y: this.y};
        this.positions[1] = {x: this.x - this.xtVel * this.trailLen * this.trailPct, y: this.y - this.ytVel * this.trailLen * this.trailPct};
    }

    draw(ctx, colour, alpha) {
        //colour is a string like h,s%,l%.
        ctx.fillStyle =  colour;
        ctx.strokeStyle = ctx.fillStyle
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.moveTo(this.positions[0].x, this.positions[0].y);
        ctx.lineTo(this.positions[1].x, this.positions[1].y);
        ctx.lineWidth = this.radius;
        ctx.lineCap = 'round';
        ctx.stroke();
    }


}
