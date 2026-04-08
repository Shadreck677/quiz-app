import { describe, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { FirstPage } from "../components/firstPage";
import userEvent from "@testing-library/user-event";

describe("firstPage", () => {
  it("should render first page", async () => {
    render(
      <MemoryRouter>
        <FirstPage />
      </MemoryRouter>
    );
    const editButton = screen.getByRole("button", { name: "Start Quiz" });
    await userEvent.click(editButton);
  });
});
