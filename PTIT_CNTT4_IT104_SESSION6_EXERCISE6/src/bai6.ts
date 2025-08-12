class Student {
    private id: number;
    private name: string;

    constructor (id:number, name: string) {
        this.id = id;
        this.name = name;
    }

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }

}
let fullStudents: Student[] = [];
class Classroom {
    private students: Student[] = [];

    showStudents(): void {
        this.students.forEach((student) => {
            console.log(`ID: ${student.getId()} - Tên: ${student.getName()}`);
        })
    }
    addStudent (student: Student): void {
        this.students.push(student);
    }
    filterStudent(id:number): Student [] {
        return this.students.filter(student => student.getId() === id);
    }
    addStudentInClass (id:number):void {
        let index = fullStudents.findIndex(student => student.getId() === id);
        if (index !==-1) {
            let student = fullStudents[index];
            this.addStudent(student);
            fullStudents.splice(index, 1);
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
