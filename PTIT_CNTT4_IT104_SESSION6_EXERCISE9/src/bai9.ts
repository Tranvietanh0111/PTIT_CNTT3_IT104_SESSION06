class Book {
    private id: number;
    private title: string;
    private author: string;
    private stock: number;
    private status: string;

    constructor(id: number, title: string, author: string, stock: number, status: string) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
    getId(): number {
        return this.id;
    }
    getTitle(): string {
        return this.title;
    }
    getAuthor(): string {
        return this.author;
    }
    getStock(): number {
        return this.stock;
    }
    getStatus(): string {
        return this.status;
    }

    setStock(stock: number): void {
        this.stock = stock;
    }
    setStatus(status: string): void {
        this.status = status
    }
}

class Member {
    private id: number;
    private name: string;
    private contact: string;
    private lendedBooks: LendedBook[] = [];
    private status: string;

    constructor(id: number, name: string, contact: string, status: string) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
    }
    getId(): number {
        return this.id;
    }
    getName(): string {
        return this.name;
    }
    getContact(): string {
        return this.contact;
    }
    getLendedBooks(): LendedBook[] {
        return this.lendedBooks;
    }
    getStatus(): string {
        return this.status;
    }
    lendBook(book: LendedBook): void {
        this.lendedBooks.push(book);
    }
    setStatus(newStatus: string): void {
        this.status = newStatus;
    }
}

class LendedBook {
    private memberId: number;
    private bookId: number;
    private dueDate: string;

    constructor(memberId: number, bookId: number, dueDate: string) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
    getMemberId(): number {
        return this.memberId;
    }
    getBookId(): number {
        return this.bookId;
    }
    getDueDate(): string {
        return this.dueDate;
    }
}

class Library {
    private books: Book[] = [];
    private members: Member[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    showBook(): void {
        this.books.forEach((book) =>
            console.log(`ID: ${book.getId()} - Tên: ${book.getTitle()} - Tác giả: ${book.getAuthor()} - SL: ${book.getStock()} - Tình trạng: ${book.getStatus()}`)
        );
    }
    addMember(member: Member): void {
        this.members.push(member);
    }
    registerMember(id: number, name: string, contact: string): void {
        let newMember = new Member(id, name, contact, "ONL");
        this.members.push(newMember);
    }
    blockMember(id: number): void {
        let member = this.members.find(m => m.getId() === id);
        if (member) {
            member.setStatus("Khoá");
        }
    }
    showMembers(): void {
        this.members.forEach((member) => {
            console.log(`ID: ${member.getId()} - Tên: ${member.getName()} - Liên hệ: ${member.getContact()} - Trạng thái: ${member.getStatus()}`);
        });
    }
}

let libraty = new Library();

let book1 = new Book(1, "Doraemon", "Nguyễn A", 3, "Còn hàng");
let book2 = new Book(2, "Shin", "Nguyễn AB", 5, "Còn hàng");
let book3 = new Book(3, "Naruto", "Nguyễn ABC", 0, "Hết");
let book4 = new Book(4, "7 viên ngọc rồng", "Nguyễn ABCD", 0, "Hết");
let book5 = new Book(5, "cổ tích", "Nguyễn ABCDE", 10, "Còn hàng");
libraty.addBook(book1);
libraty.addBook(book2);
libraty.addBook(book3);
libraty.addBook(book4);
libraty.addBook(book5);
console.log("Truyện");
libraty.showBook();

libraty.registerMember(1, "Đoàn", "0123456789");
libraty.registerMember(2, "PAnh", "012345678");
libraty.registerMember(3, "Hào", "0123456");
console.log("Thành viên");
libraty.showMembers();

libraty.blockMember(3);
console.log("Khoá");
libraty.showMembers();