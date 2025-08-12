class Shape {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        console.log(` Chiều rộng: ${this.width}`);
        console.log(` Chiều dài: ${this.height}`);
    }
}
let HCN = new Rectangle("Hình chữ nhật", 5, 15);
console.log(` Tên hình: ${HCN.getName()}`);
HCN.getSize();
