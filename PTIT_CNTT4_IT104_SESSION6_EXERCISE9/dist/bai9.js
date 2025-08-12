class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    getStock() {
        return this.stock;
    }
    getStatus() {
        return this.status;
    }
    setStock(stock) {
        this.stock = stock;
    }
    setStatus(status) {
        this.status = status;
    }
}
class Member {
    constructor(id, name, contact, status) {
        this.lendedBooks = [];
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    getContact() {
        return this.contact;
    }
    getLendedBooks() {
        return this.lendedBooks;
    }
    getStatus() {
        return this.status;
    }
    lendBook(book) {
        this.lendedBooks.push(book);
    }
    setStatus(newStatus) {
        this.status = newStatus;
    }
}
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
    getMemberId() {
        return this.memberId;
    }
    getBookId() {
        return this.bookId;
    }
    getDueDate() {
        return this.dueDate;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBook() {
        this.books.forEach((book) => console.log(`ID: ${book.getId()} - Tên: ${book.getTitle()} - Tác giả: ${book.getAuthor()} - SL: ${book.getStock()} - Tình trạng: ${book.getStatus()}`));
    }
    addMember(member) {
        this.members.push(member);
    }
    registerMember(id, name, contact) {
        let newMember = new Member(id, name, contact, "ONL");
        this.members.push(newMember);
    }
    blockMember(id) {
        let member = this.members.find(m => m.getId() === id);
        if (member) {
            member.setStatus("Khoá");
        }
    }
    showMembers() {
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
