import { useState } from "react";
import Library from "../domain/Library";
import Book from "../domain/Book";
import User from "../domain/User";

export default function useLibrary() {
  const [library, setLibrary] = useState(
    new Library([new Book("React", 2), new Book("Node", 1)])
  );

  const [user, setUser] = useState(new User("Ashish"));
  const [error, setError] = useState(null);

  const borrow = title => {
    try {
      const result = user.borrow(library, title);
      setUser(result.user);
      setLibrary(result.library);
      setError(null);
    } catch (e) {
      setError(e.message || "Something went wrong");
    }
  };

  const returnBook = title => {
    try {
      const result = user.return(library, title);
      setUser(result.user);
      setLibrary(result.library);
      setError(null);
    } catch (e) {
      setError(e.message || "Something went wrong");
    }
  };

  return { library, user, borrow, returnBook, error };
}
