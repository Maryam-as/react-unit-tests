import { render, screen } from "@testing-library/react";

import Async from "./Async";

describe("Async component", () => {
  test("renders posts if request succeeds", async () => {
    // Override the built-in fetch function with a mock using Jest
    // This prevents actual HTTP requests during testing
    // and allows us to simulate different API responses
    window.fetch = jest.fn();

    // Mock a successful fetch response that resolves to a list of posts
    window.fetch.mockResolvedValueOnce({
      json: async () => [{ id: "p1", title: "First post" }],
    });

    render(<Async />);

    const listItemElements = await screen.findAllByRole("listitem");
    expect(listItemElements).not.toHaveLength(0);
  });
});
