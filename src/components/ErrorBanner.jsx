export default function ErrorBanner({ message }) {
    if (!message) return null;
    return <p style={{ color: "red" }}>{message}</p>;
  }
  