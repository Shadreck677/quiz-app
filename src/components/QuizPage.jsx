import React, { useRef } from "react";
import { useState, useEffect } from "react";
import "../css/QuizPage.css";
import QuizFooter from "./Quizfooter";
import ScoreBoard from "./ScoreBoard";

const questions = [
  {
    id: 1,
    question: "What is the sum of 130 + 125 + 191?",
    options: ["335", "456", "446", "426"],
    answer: "446",
    explanation: "130 + 125 + 191 equals 446.",
  },
  {
    id: 2,
    question: "50 times of 8 is equal to ?",
    options: ["80", "400", "4000", "800"],
    answer: "400",
    explanation: "50 times 8 equals 400.",
  },
  {
    id: 3,
    question: "if we minus 712 from 1500, how much do we get ?",
    options: ["788", "768", "778", "758"],
    answer: "788",
    explanation: "1500 - 712 equals 788.",
  },
  {
    id: 4,
    question: "The product of 82 and 5 is ?",
    options: ["420", "80", "410", "None of these"],
    answer: "410",
    explanation: "82 multiplied by 5 equals 410.",
  },
  {
    id: 5,
    question: "Find the missing terms in multiple of 3: 3, 6, 9 ___, 15 ?",
    options: ["10", "13", "11", "12"],
    answer: "12",
    explanation: "The missing term is 12, as it is a multiple of 3.",
  },
  {
    id: 6,
    question: "Solve 24 ÷ 8 + 2 ?",
    options: ["6", "8", "5", "12"],
    answer: "5",
    explanation: "24 divided by 8 plus 2 equals 5.",
  },
  {
    id: 7,
    question: "Solve: 300 - (150 * 2) ?",
    options: ["100", "0", "150", "50"],
    answer: "0",
    explanation: "300 - (150 * 2) equals 0.",
  },
  {
    id: 8,
    question: "The product of 121 * 0 * 200 * 25 is ?",
    options: ["4000", "1500", "0", "None of these"],
    answer: "0",
    explanation: "Any number multiplied by 0 equals 0.",
  },
  {
    id: 9,
    question: "20 + (90 ÷ 2) is equal to ?",
    options: ["800", "80", "4000", "65"],
    answer: "65",
    explanation: "20 plus (90 divided by 2) equals 65.",
  },
  {
    id: 10,
    question: "What is the next prime number after 5 ?",
    options: ["6", "9", "7", "11"],
    answer: "7",
    explanation: "The next prime number after 5 is 7.",
  },
];

const QuizPage = ({ setScore, setCurrentQuestion, setHeader, score }) => {
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [timeLeft, setTimeLeft] = useState(40);
  const [isCorrect, setIsCorrect] = useState(null);
  const [explanation, setExplanation] = useState("");
  const [showFooter, setShowFooter] = useState(false);
  const [disableOptions, setDisableOptions] = useState(false); // state to disable buttons
  const [quizFinished, setQuizFinished] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0); // Track correct answers
  const timerRef = useRef(null); // Ref to store the timer interval

  useEffect(() => {
    setHeader(true); // Show header when QuizPage is loaded
    return () => setHeader(false); // Hide header when QuizPage is unmounted
  }, [setHeader]);

  // --- TIMER LOGIC ---
  useEffect(() => {
    const startTimer = () => {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === 1) {
            clearInterval(timerRef.current);
            setShowFooter(true);
            setExplanation("Time out");
            setDisableOptions(true);
            return <QuizFooter explanation={"Time out"} onNext={handleNext} />;
          }
          return prev - 1;
        });
      }, 1000);
    };

    startTimer();

    return () => clearInterval(timerRef.current);
  }, [activeQuestion]);

  const handleNext = () => {
    if (activeQuestion < questions.length - 1) {
      setActiveQuestion((prev) => prev + 1);
      setCurrentQuestion((prev) => prev + 1);
      setShowFooter(false);
      setTimeLeft(40);
      setDisableOptions(false);
    } else {
      setDisableOptions(false);
    }
  };

  const handleAnswer = (selectedOption) => {
    clearInterval(timerRef.current); // Stop the timer immediately
    setDisableOptions(true); // Disable options

    const currentQ = questions[activeQuestion];

    // Check if correct
    const correct = selectedOption === currentQ.answer;
    setIsCorrect(correct);
    setExplanation(currentQ.explanation);
    setShowFooter(true); // Show footer after answering

    if (correct) {
      setScore((prev) => prev + 10);
      setCorrectAnswers((prev) => prev + 1); // Increment correct answers
    }
  };

  const currentQ = questions[activeQuestion];

  return (
    <div className="quiz-container">
      {!quizFinished && (
        <>
          {/* 1. Timer Display */}
          <div className="timer-section">
            <span>
              <p className="timer-name">
                <small>Timer</small>
              </p>
            </span>
            <span className="timer-number">
              <small>{timeLeft}</small>
            </span>
          </div>

          {/* 2. Question Text */}
          <h2 className="question-text">Question : {currentQ.question}</h2>

          {/* 3. Answer Options (Grid) */}
          <div className="options-grid">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                className="option-button"
                onClick={() => handleAnswer(option)}
                disabled={disableOptions} // Disable button if disableOptions is true
              >
                {option}
              </button>
            ))}
          </div>

          {/* 4. Footer */}
          {showFooter && (
            <QuizFooter
              isCorrect={isCorrect}
              explanation={explanation}
              onNext={() => {
                if (activeQuestion < questions.length - 1) {
                  setActiveQuestion((prev) => prev + 1);
                  setCurrentQuestion((prev) => prev + 1);
                  setTimeLeft(40);
                  setIsCorrect(null);
                  setExplanation("");
                  setShowFooter(false); // Hide footer for next question
                  setDisableOptions(false); // Re-enable options for next question
                } else {
                  setShowFooter(false); // Hide footer
                  setDisableOptions(true); // Disable options
                  setQuizFinished(true); // Mark quiz as finished
                  setHeader(false); // Hide header when quiz is finished
                }
              }}
            />
          )}
        </>
      )}

      {quizFinished && (
        <ScoreBoard
          totalQuestions={questions.length}
          totalMarks={questions.length * 10}
          score={score}
          correctAnswers={correctAnswers} // Pass correct answers to ScoreBoard
          onRetry={() => {
            setActiveQuestion(0);
            setScore(0);
            setCorrectAnswers(0); // Reset correct answers
            setQuizFinished(false);
            setTimeLeft(40);
            setDisableOptions(false);
            setHeader(true); // Show header again
            setCurrentQuestion(1); // Reset question count to 1
          }}
          onClose={() => {
            setQuizFinished(false);
            setHeader(false); // Hide header when navigating to the first page
            setCurrentQuestion(1); // Reset question count to 1
            window.location.href = "/"; // Navigate to the first page
          }}
        />
      )}
    </div>
  );
};

export default QuizPage;
