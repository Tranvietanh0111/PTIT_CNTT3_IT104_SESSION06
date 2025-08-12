abstract class Job {
    type: string;
    constructor (type: string) {
        this.type = type;
    }

    printType(): string {
        return ` Loại công việc: ${this.type}`
    }

    abstract calculateSalary(): number;
}

class PartTime extends Job {
    workingHour: number;
    constructor (type: string, workingHour: number) {
        super(type);
        this.workingHour = workingHour;
    }
    calculateSalary(): number {
        return 30000 * this.workingHour;
    }
}

class Fulltime extends Job {
    constructor (type: string) {
        super(type);
    }
    calculateSalary(): number {
        return 10000000
    }
}

let part = new PartTime("Phục vụ quán nước", 12);
console.log(part.printType());
console.log(` Lương: ${part.calculateSalary().toLocaleString()} VNĐ`);

let full = new Fulltime("Nấu ăn");
console.log(full.printType());
console.log(` Lương: ${full.calculateSalary().toLocaleString()} VNĐ`);

