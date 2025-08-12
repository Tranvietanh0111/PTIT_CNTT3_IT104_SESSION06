class Shape {
    constructor(name) {
        this.name = name;
    }
    // Metod bình thường: là đã có sẵn logic code (luồng chạy bên trong)
    getName() {
        console.log(`Đây là ${this.name}`);
    }
}
// lớp con kế thừa và triển khai logic của abstract method
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        return `Roong ${this.width} - Dài: ${this.height}`;
    }
}
let hcn = new Rectangle("HCN", 5, 10);
hcn.getName(); // Dùng chung logic dc
console.log(hcn.getSize()); // Dùng logic riêng do lớp con triển khia
