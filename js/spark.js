import { Particle } from './particle.js';

export class Spark extends Particle {

    constructor(x, y, radius, colour, screenWidth, screenHeight, gravity, trailLen, velFactor, resistance, timeToLive, canSparkle) {
        var angle = Math.random() * (Math.PI * 2);
        var xVel = Math.cos(angle) * velFactor;
        var yVel = Math.sin(angle) * velFactor;

        super(x, y, radius, screenWidth, screenHeight, xVel, yVel, gravity, resistance, trailLen);
        this.colour = colour;
        this.lastTimeLeft = timeToLive;
        this.timeLeft = timeToLive;
        this.lifespan = timeToLive;
        this.twinklesLeft = 20;
        this.canSparkle = canSparkle
    }

    remove() {
        return (
           super.remove() || 
           this.timeLeft <= 0
        )
    }

    update(delta) {
        this.lastTimeLeft = this.timeLeft;
        this.timeLeft -= delta;
       if (this.timeLeft < 0) {
            this.timeLeft = 0;
        } else {
            //Random chance to make the spark last longer, and `twinkle`
            if ((Math.random() < 0.15) && (this.timeLeft < this.lifespan / 10) && this.canSparkle && (this.twinklesLeft > 0)) {
                this.timeLeft += (delta * 10);
                this.twinklesLeft -= 1;
            }
        }
        super.update(delta);
    }

    draw(ctx) {
        var trailAlpha = this.lastTimeLeft / this.lifespan;
        if(trailAlpha > 1.0) {
            trailAlpha = 1.0;
        }
        var colour = "hsl(" + this.colour + ")"
        super.draw(ctx, colour, trailAlpha);
    }


}
