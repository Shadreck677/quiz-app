import React from "react";
import "../css/Footer.css";
import Icon from "../assets/Icon.png";

export default function QuizFooter({ isCorrect, explanation, onNext }) {
  return (
    // Dynamic class for animation

    <div className={`quiz-footer ${isCorrect !== null ? "active" : ""}`}>
      <div className="footer-left">
        <div className="status">
          <span>
            <img src={Icon} alt="light icon" className="bulb-icon" />
          </span>
          <span>
            {isCorrect !== null
              ? isCorrect
                ? "Correct Answer"
                : "Wrong Answer"
              : "Time out"}
          </span>
        </div>
        <div className="explanation">{explanation}</div>
      </div>

      <button className="next-btn" onClick={onNext}>
        Next →
      </button>
    </div>
  );
}
