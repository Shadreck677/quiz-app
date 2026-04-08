import React from "react";
import "../css/ScoreBoard.css";

export default function ScoreBoard({
  totalQuestions,
  totalMarks,
  score,
  correctAnswers,
  onRetry,
  onClose,
}) {
  let message;

  if (score <= 40) {
    message = "Nice try!";
  } else if (score > 40 && score <= 70) {
    message = "Very good!";
  } else {
    message = "Excellent!";
  }

  return (
    <div className="scoreboard-container">
      <h2 className="scoreboard-title">Score Board</h2>
      <div className="score-message">{message}</div>

      <div className="scoreboard-info">
        <p>Total Questions Answered: {totalQuestions}</p>
        <p>Total Marks: {totalMarks}</p>
        <p>
          Correct Answers: {correctAnswers} / {totalQuestions}
        </p>
      </div>
      <div className="score-display">Your Score: {score}</div>

      <div className="scoreboard-actions">
        <button
          className="btn retry"
          onClick={() => {
            onRetry();
          }}
        >
          Try Again
        </button>

        <button className="btn close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
