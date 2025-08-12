interface Geometry {
    calculateArea(): number;
    calculatePerimeter(): number;
}

class Circle implements Geometry {
    private radius: number;

    constructor (radius: number) {
        this.radius = radius;
    }

    calculateArea(): number {
        return Math.PI * this.radius **2
    }

    calculatePerimeter(): number {
        return 2 * Math.PI *this.radius;
    }
}

class Rectangle implements Geometry {
    private width: number;
    private height: number;

    constructor (width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    calculateArea(): number {
        return this.width * this.height;
    }

    calculatePerimeter(): number {
        return (this.width + this.height) *2
    }
}

let circle = new Circle(10);
console.log(" Diện tích : ", circle.calculateArea().toFixed(1));
console.log(" Diện tích : ", circle.calculatePerimeter().toFixed(1));

let rectangle  = new Rectangle (5, 10);
console.log(" Diện tích : ", rectangle.calculateArea());
console.log(" Diện tích : ", rectangle.calculatePerimeter());