import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";

test("borrow flow works", () => {
  render(<App />);
  fireEvent.click(screen.getByText("Borrow"));
  expect(screen.getByText("Borrowed")).toBeInTheDocument();
});
