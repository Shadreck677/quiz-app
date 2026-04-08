import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { FirstPage } from "../components/firstPage";
import QuizPage from "../components/QuizPage";

describe("firstPage", () => {
  it("should navigate to quiz page on button click", async () => {
    // Mock the required props dummy functions that do nothing but prevent crashes when called
    const mockProps = {
      setScore: vi.fn(),
      setCurrentQuestion: vi.fn(),
      setHeader: vi.fn(),
      score: 0,
    };

    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<FirstPage />} />
          <Route path="/quiz" element={<QuizPage {...mockProps} />} />
        </Routes>
      </MemoryRouter>
    );

    const startButton = screen.getByRole("button", { name: "Start Quiz" });
    await userEvent.click(startButton);

    expect(screen.getByText(/Question/i)).toBeInTheDocument();
  });
});
