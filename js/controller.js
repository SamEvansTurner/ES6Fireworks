import { Shell } from './shell.js';
import { Spark } from './spark.js';

export class Controller {

    constructor(canvas, ctx, width, height) {
        this.shells = [];
        this.maxShells = 8;
        this.initialShells = 5;

        this.sparks = [];
        this.canvas = canvas;
        this.ctx = ctx;

        this.width = canvas.width
        this.height = canvas.height

        var yVelScale = this.height / 1.3;
        var yVel = -yVelScale + Math.random() * (yVelScale / 4)

        for (var i = 0; i < this.initialShells; i++) {
            yVel += (-Math.random() + (Math.random() * 2)) * (yVelScale / 30)
            this.shells.push(new Shell(this.width, this.height, yVel))
        }

        this.cw = width;
        this.ch = height;
    }

    update(delta) {

        if (this.shells.length < this.maxShells &&
            (Math.random()) < (delta)) {
                var numShells = 1 + Math.floor(Math.random() * 5);
                var yVelScale = this.height / 1.3;
                var yVel = -yVelScale + Math.random() * (yVelScale / 4)
                for (var i = 0; i < numShells; i ++) {
                    yVel += (-Math.random() + (Math.random() * 2)) * (yVelScale / 30)
                    this.shells.push(new Shell(this.width, this.height, yVel))
                }
        }


        for (var i = this.shells.length - 1; i >= 0; i--) {
            var shell = this.shells[i];

            if (shell.remove()) {
                this.sparks = this.sparks.concat(shell.getSparks())
                // remove the spent shell and continue so we don't call update/render on it
                this.shells.splice(i, 1);
                shell.delete();
                shell = null;
                continue;
            }

            shell.update(delta);
        }

        for (var i = this.sparks.length - 1; i >= 0; i--) {
            var spark = this.sparks[i];
            if (spark.remove()) {
                this.sparks.splice(i, 1)
                spark = null;
                //newSparks = sparks.filter((x, i) => i !== index);
                continue;
            }

            spark.update(delta);
        }

    }

    draw() {
        for (var i = this.shells.length - 1; i >= 0; i--) {
            const shell = this.shells[i];
            shell.draw(this.ctx);
        }
        for (var i = this.sparks.length - 1; i >= 0; i--) {
            const spark = this.sparks[i];
            spark.draw(this.ctx);
        }
    }
}