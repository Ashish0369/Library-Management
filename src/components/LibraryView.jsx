export default function LibraryView({ library, onBorrow }) {
    const books = library.viewBooks();
  
    return (
      <div className="section">
        <h3>📚 Available Books</h3>
  
        {!books.length && <p>Library is empty</p>}
  
        <div className="list">
          {books.map(book => (
            <div className="card" key={book.title}>
              <span>
                {book.title} ({book.copies} copies)
              </span>
  
              <button onClick={() => onBorrow(book.title)}>
                Borrow
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }
  