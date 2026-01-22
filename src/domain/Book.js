export default class Book {
    constructor(title, copies = 1) {
      this.title = title;
      this.copies = copies;
    }
  
    borrow() {
      if (this.copies <= 0) throw new Error("No copies left");
      return new Book(this.title, this.copies - 1);
    }
  
    returnCopy() {
      return new Book(this.title, this.copies + 1);
    }
  }
  