class Circle {
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * Math.pow(this.radius, 2);
    }
    calculatePerimeter() {
        return 2 * Math.PI * this.radius;
    }
}
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
        return (this.width + this.height) * 2;
    }
}
let circle = new Circle(10);
console.log(" Diện tích : ", circle.calculateArea().toFixed(1));
console.log(" Diện tích : ", circle.calculatePerimeter().toFixed(1));
let rectangle = new Rectangle(5, 10);
console.log(" Diện tích : ", rectangle.calculateArea());
console.log(" Diện tích : ", rectangle.calculatePerimeter());
