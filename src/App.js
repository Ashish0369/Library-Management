import useLibrary from "./Hooks/useLibrary";
import LibraryView from "./components/LibraryView";
import UserPanel from "./components/UserPanel";
import "./styles.css";

export default function App() {
  const { library, user, borrow, returnBook, error } = useLibrary();

  return (
    <div className="app">
      <div className="header">
        <h2>📖 Library Management System</h2>
        <p>Borrow up to 2 books at a time</p>
      </div>

      {error && <div className="error">{error}</div>}

      <LibraryView library={library} onBorrow={borrow} />
      <UserPanel user={user} onReturn={returnBook} />
    </div>
  );
}
