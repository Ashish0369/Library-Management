import { BorrowLimitError, AlreadyBorrowedError } from "./errors";

export default class User {
  constructor(name, borrowed = []) {
    this.name = name;
    this.borrowed = borrowed;
  }

  borrow(library, title) {
    if (this.borrowed.length >= 2) throw new BorrowLimitError();
    if (this.borrowed.includes(title)) throw new AlreadyBorrowedError();

    const updatedLibrary = library.borrowBook(title);
    return {
      user: new User(this.name, [...this.borrowed, title]),
      library: updatedLibrary
    };
  }

  return(library, title) {
    const updatedBorrowed = this.borrowed.filter(b => b !== title);
    return {
      user: new User(this.name, updatedBorrowed),
      library: library.returnBook(title)
    };
  }
}
