abstract class Shape {
    constructor(protected name: string) {}

    // Metod bình thường: là đã có sẵn logic code (luồng chạy bên trong)
    getName(): void {
        console.log(`Đây là ${this.name}`);
        
    }

    // abstract methodt: chưa có logic , bắt buộc lớp con viết logic
    abstract getSize():string;
}

// lớp con kế thừa và triển khai logic của abstract method
class Rectangle extends Shape {
    private width: number;
    private height: number;
    constructor (name: string, width: number, height: number) {
        super(name);
        this.width= width;
        this.height = height;
    }
    getSize():string {
        return `Roong ${this.width} - Dài: ${this.height}`
    }
}

let hcn = new Rectangle("HCN", 5, 10);
hcn.getName(); // Dùng chung logic dc
console.log(hcn.getSize()); // Dùng logic riêng do lớp con triển khia
