class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        return ` Loại công việc: ${this.type}`;
    }
}
class PartTime extends Job {
    constructor(type, workingHour) {
        super(type);
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
class Fulltime extends Job {
    constructor(type) {
        super(type);
    }
    calculateSalary() {
        return 10000000;
    }
}
let part = new PartTime("Phục vụ quán nước", 12);
console.log(part.printType());
console.log(` Lương: ${part.calculateSalary().toLocaleString()} VNĐ`);
let full = new Fulltime("Nấu ăn");
console.log(full.printType());
console.log(` Lương: ${full.calculateSalary().toLocaleString()} VNĐ`);
