export default function UserPanel({ user, onReturn }) {
    return (
      <div className="section">
        <h3>🙋 Your Borrowed Books ({user.borrowed.length} / 2)</h3>
  
        {!user.borrowed.length && <p>No books borrowed yet</p>}
  
        <div className="list">
          {user.borrowed.map(book => (
            <div className="card" key={book}>
              <span>{book}</span>
  
              <button onClick={() => onReturn(book)}>
                Return
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }
  