class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    setName(newName) {
        this.name = newName;
    }
}
let fullStudents = [];
class Classroom {
    constructor() {
        this.students = [];
    }
    showStudents() {
        this.students.forEach((student) => {
            console.log(`ID: ${student.getId()} - Tên: ${student.getName()}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        return this.students.filter(student => student.getId() === id);
    }
    addStudentInClass(id) {
        let index = fullStudents.findIndex(student => student.getId() === id);
        if (index !== -1) {
            let student = fullStudents[index];
            this.addStudent(student);
            fullStudents.splice(index, 1);
        }
    }
    removeStudent(id) {
        let index = this.students.findIndex(student => student.getId() === id);
        if (index !== -1) {
            let removeStd = this.students.splice(index, 1)[0];
            fullStudents.push(removeStd);
        }
    }
    editStudent(id, newName) {
        let student = this.students.find(student => student.getId() === id);
        if (student) {
            student.setName(newName);
        }
    }
}
fullStudents.push(new Student(1, "Lan Hồng"));
fullStudents.push(new Student(2, "Lan Vân"));
fullStudents.push(new Student(3, "An"));
fullStudents.push(new Student(4, "Hào"));
fullStudents.push(new Student(5, "Sơn"));
fullStudents.push(new Student(6, "Đạt"));
let class1 = new Classroom();
let class2 = new Classroom();
class1.addStudentInClass(1);
class1.addStudentInClass(3);
class1.addStudentInClass(5);
class2.addStudentInClass(2);
class2.addStudentInClass(4);
class2.addStudentInClass(6);
console.log("Lớp 1");
class1.showStudents();
console.log("Lớp 2");
class2.showStudents();
class1.removeStudent(3);
console.log("Sau remove");
class1.showStudents();
class1.editStudent(5, "Hà Lan");
console.log("Sau khi thay đổi");
class1.showStudents();
console.log("Sinh k có trong lớp nào");
fullStudents.forEach(student => console.log(`ID: ${student.getId()} - Tên: ${student.getName()}`));
