import { Routes, Route, Navigate } from "react-router-dom";
import { FirstPage } from "./components/firstPage";
import QuizPage from "./components/QuizPage";
import Header from "./components/Header";
import { useState } from "react";
import ScoreBoard from "./components/ScoreBoard";

export default function App() {
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [showHeader, setHeader] = useState(false);

  return (
    <div>
      {showHeader && (
        <Header
          score={score}
          questionCount={currentQuestion}
          totalQuestions={10}
        />
      )}

      <Routes>
        <Route path="/" element={<FirstPage />} />
        {/* Render ScoreBoard only when quiz is finished */}
        <Route
          path="/quiz"
          element={
            <QuizPage
              setScore={setScore}
              setCurrentQuestion={setCurrentQuestion}
              setHeader={setHeader} // Pass setHeader to QuizPage
              score={score} // Pass score to QuizPage
            />
          }
        />
        {/* Redirect to home for undefined routes */}

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}
