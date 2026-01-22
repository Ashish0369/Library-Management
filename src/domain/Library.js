import Book from "./Book";
import { BookNotFoundError } from "./errors";

export default class Library {
  constructor(books = []) {
    this.books = books;
  }

  viewBooks() {
    return this.books;
  }

  addBook(book) {
    const existing = this.books.find(b => b.title === book.title);

    if (!existing) return new Library([...this.books, book]);

    return new Library(
      this.books.map(b =>
        b.title === book.title ? new Book(b.title, b.copies + book.copies) : b
      )
    );
  }

  borrowBook(title) {
    const book = this.books.find(b => b.title === title);
    if (!book) throw new BookNotFoundError();

    const updatedBook = book.borrow();
    const updatedBooks =
      updatedBook.copies === 0
        ? this.books.filter(b => b.title !== title)
        : this.books.map(b => (b.title === title ? updatedBook : b));

    return new Library(updatedBooks);
  }

  returnBook(title) {
    const book = this.books.find(b => b.title === title);

    if (!book) {
      return this.addBook(new Book(title, 1));
    }

    return new Library(
      this.books.map(b =>
        b.title === title ? book.returnCopy() : b
      )
    );
  }
}
