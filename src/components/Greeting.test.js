import { render, screen } from "@testing-library/react";

import Greeting from "./Greeting";

// Group related tests for the Greeting component together using 'describe'
// to improve readability and organization of test cases.
describe("Greeting component", () => {
  test("renders Hello World as a text", () => {
    // Arrange
    render(<Greeting />);

    // Act
    // ... nothing

    // Assert
    // const helloWorldElement = screen.getByText(/hello world/i);
    const helloWorldElement = screen.getByText("Hello World", { exact: false });
    expect(helloWorldElement).toBeInTheDocument();
  });
});
