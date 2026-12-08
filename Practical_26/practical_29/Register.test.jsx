
import { describe, test, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import Register from "./Register";

afterEach(() => {
  cleanup();
});

describe("Register Component", () => {

  test("validation error", () => {
    render(<Register />);

    fireEvent.click(screen.getByText("Register"));

    expect(screen.getByText("Email is required"))
      .toBeInTheDocument();
  });

  test("successful registration", () => {
    render(<Register />);

    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "test@gmail.com" }
    });

    fireEvent.click(screen.getByText("Register"));

    expect(screen.getByText("Registration successful"))
      .toBeInTheDocument();
  });

});
