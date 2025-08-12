class Vehicle {
    constructor() {
        this.speed = 0;
    }
    speedUp() {
        this.speed += 50;
        console.log(` đã tăng tốc độ ${this.speed}`);
    }
    slowDown() {
        this.speed = Math.max(0, this.speed - 25);
        console.log(` Giảm tốc độ xuống ${this.speed}`);
    }
    stop() {
        this.speed = 0;
        console.log(` tốc độ về  ${this.speed}`);
    }
}
let vehicle1 = new Vehicle();
vehicle1.speedUp();
vehicle1.slowDown();
vehicle1.stop();
