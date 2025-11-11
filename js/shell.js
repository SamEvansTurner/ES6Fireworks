import { Particle } from './particle.js';
import  * as constants from './constants.js';
import { Spark } from './spark.js';

export class Shell extends Particle {

    constructor(screenWidth, screenHeight, yVel) {
        var x, y, gravity
        x = 10 + Math.floor(Math.random() * screenWidth - 20) 
        y = screenHeight

        var xVelScale = screenWidth;
        var gravity = screenHeight / 3;
        var xVel = 0
        if (x < (screenWidth * 0.33)) {
            xVel =  Math.random() * (xVelScale / 8)
        } else if (x > screenWidth * 0.66) {
            xVel = Math.random() * (-xVelScale / 8)
        } else {
            xVel = (-xVelScale / 32) + Math.random() * (- xVelScale / 16)
        }    
        var radius = 1
        var trailLen = 0.02

        super(x, y, radius, screenWidth, screenHeight, xVel, yVel, gravity, 1.0, trailLen);

        this.sparks = [];
        this.height = screenHeight;
        this.width = screenWidth;
        this.genSparks();
        this.alpha = 0.66 + (Math.random() * 0.33);
    }

    remove() {
        return this.yVel > -(this.maxY / 20) || this.y < -30
    }

    getSparks() {
        for (var s = 0; s < this.sparks.length; s++) {
            this.sparks[s].x = this.x;
            this.sparks[s].y = this.y;
        }
        return this.sparks;
    }

    update(delta) {
        super.update(delta);
    }

    draw(ctx) {
        var colour = "hsl(" + "0, 0%, 50%" + ")"
        super.draw(ctx, colour, 1.0);
    }

    delete() {
        this.sparks = [];
        this.sparks = null;
    }

    genSparks() {
        //Use numSparks as a delta for all factors other than colour as it is a `bigger` firework
        const numSparks = constants.shell_sparksMin + Math.floor(Math.random() * (constants.shell_sparksMax - constants.shell_sparksMin));
        const sizeFactor = 1 + ((numSparks - constants.shell_sparksMin) / (constants.shell_sparksMax - constants.shell_sparksMin))
        this.radius *= (sizeFactor*3);
        const colours = [];
        const numColours = constants.minColours + Math.round(Math.random() * (constants.maxColours - constants.minColours));

        // Choose a random set of colors for a shell when it explodes
        var startHue = Math.floor(Math.random() * 361)
        for (var c = 0; c < numColours; c++) {
            var lightness
            // Some percentage of the time, bump saturation to 0 to get some white sparks
            if (Math.random() < constants.whiteChance && numColours > 2) {
                lightness = 100;
            } else {
                lightness = 60 + Math.floor(Math.random() * 20);
            }
            var hue = startHue -5 + (Math.random() * 10);

            colours.push("" + hue + ", 100%, " + lightness + "%");
        }
                            
        // get a copy of the parent shells position so everything is independent
        const sparkX = 0;
        const sparkY = 0;
        var grav = (Math.random() * (this.height / 60)) / (sizeFactor)
        var trailLen = (0.1 + (Math.random() / 2)) * (sizeFactor / 4)
        var radius = (constants.minRadius + (Math.random() * (constants.maxRadius - constants.minRadius))) * (sizeFactor/2)
        var resistance = 0.90 + (Math.random() * 0.09)
        var canSparkle = ((Math.random() * (sizeFactor * 0.66)) > constants.sparkleChance)
    
        for (var s = 0; s < numSparks; s++) {
            const colour = colours[Math.floor(Math.random() * numColours)];
            var randRange = constants.minVelocity + Math.floor(Math.random() * (constants.maxVelocity - constants.minVelocity) * sizeFactor)
            var velFactor = ((randRange/2) + (Math.random() * (randRange/2))) * sizeFactor
            var timeToLive = (velFactor/(randRange+constants.minVelocity)) + (Math.random() /2)
            this.sparks.push(new Spark(sparkX, sparkY, radius, colour, this.width, this.height, grav, trailLen, velFactor, resistance, timeToLive, canSparkle));
        }

    }


}

