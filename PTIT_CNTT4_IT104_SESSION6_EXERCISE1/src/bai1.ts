abstract class Shape {
    name: string;
    constructor (name: string) {
        this.name = name;
    }

    getName():string {
        return this.name;
    }

    abstract getSize():void;
}

class Rectangle extends Shape {
    private width: number;
    private height: number;

    constructor (name: string, width:number, height:number) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize(): void {
        console.log(` Chiều rộng: ${this.width}`);
        console.log(` Chiều dài: ${this.height}`);
    }
}

let HCN = new Rectangle("Hình chữ nhật", 5, 15);

console.log(` Tên hình: ${HCN.getName()}`);
HCN.getSize();