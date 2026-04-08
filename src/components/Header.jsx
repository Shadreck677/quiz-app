import React from "react";
import SmallLogo from "../assets/SmallLogo.png";
import "../css/Header.css";

function Header({ score, questionCount, totalQuestions }) {
  return (
    <div>
      <header className="quiz-header">
        {/* LEFT SIDE: Logo */}
        <div className="header-left">
          <div className="logo-circle">
            <span className="logo-text">
              <img src={SmallLogo} alt="Quiz Logo" className="small-logo"></img>
            </span>
          </div>
          <div className="Heading">
            <span>
              <h1>Quiz challenge</h1>
            </span>
          </div>
        </div>
        <div className="header-right">
          {/* Score Section */}
          <div className="stat-item">
            <span className="stat-label" id="your-score">
              Your score :{" "}
            </span>
            <span className="score-box"> {score} </span>
          </div>
          {/* Question Counter */}
          <div className="stat-item">
            <span className="stat-label">Total Question : </span>
            <span className="stat-value">
              {questionCount}/{totalQuestions}
            </span>
          </div>

          {/* Total Marks (Static) */}
          <div className="stat-item">
            <span className="stat-label">Total Marks : </span>
            <span className="stat-value">{totalQuestions * 10}</span>
          </div>
        </div>
      </header>
    </div>
  );
}

export default Header;
