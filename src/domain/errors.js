export class BorrowLimitError extends Error {
    constructor() {
      super("User can borrow only 2 books");
    }
  }
  
  export class AlreadyBorrowedError extends Error {
    constructor() {
      super("User already borrowed this book");
    }
  }
  
  export class BookNotFoundError extends Error {
    constructor() {
      super("Book not found in library");
    }
  }
  