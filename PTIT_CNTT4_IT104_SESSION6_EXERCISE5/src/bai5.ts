interface changeSpeed {
    speedUp():void;
    slowDown():void;
    stop():void;
}

class Vehicle implements changeSpeed {
    private speed: number;
    constructor() {
        this.speed = 0;
    }

    speedUp(): void {
        this.speed +=50;
        console.log(` đã tăng tốc độ ${this.speed}`);   
    }

    slowDown(): void {
        this.speed = Math.max(0, this.speed -25);
        console.log(` Giảm tốc độ xuống ${this.speed}`);
    }
    stop():void {
        this.speed =0;
        console.log(` tốc độ về  ${this.speed}`);
    }
}

let vehicle1 = new Vehicle();
vehicle1.speedUp();
vehicle1.slowDown();
vehicle1.stop();