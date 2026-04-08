import LOGO from "../assets/LOGO.png";
import "../css/firstPage.css";
import { useNavigate } from "react-router-dom";

export const FirstPage = () => {
  const navigate = useNavigate();

  const handleStartQuiz = () => {
    navigate("/quiz");
  };

  return (
    <div className="first-page">
      <div />
      <img src={LOGO} alt="Quiz Logo" className="logo-image" />
      <button className="start-quiz-button" onClick={handleStartQuiz}>
        Start Quiz
      </button>
    </div>
  );
};
