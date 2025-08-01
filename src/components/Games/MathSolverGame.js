import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTimes, faClock } from '@fortawesome/free-solid-svg-icons';

const MathSolverGame = ({ onComplete }) => {
  const [currentProblem, setCurrentProblem] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isGameOver, setIsGameOver] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [problemsSolved, setProblemsSolved] = useState(0);

  // Generate a random math problem
  const generateProblem = () => {
    const operations = ['+', '-', '*'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    let num1, num2, answer;

    switch (operation) {
      case '+':
        num1 = Math.floor(Math.random() * 50) + 1;
        num2 = Math.floor(Math.random() * 50) + 1;
        answer = num1 + num2;
        break;
      case '-':
        num1 = Math.floor(Math.random() * 50) + 25;
        num2 = Math.floor(Math.random() * num1) + 1;
        answer = num1 - num2;
        break;
      case '*':
        num1 = Math.floor(Math.random() * 12) + 1;
        num2 = Math.floor(Math.random() * 12) + 1;
        answer = num1 * num2;
        break;
      default:
        num1 = Math.floor(Math.random() * 20) + 1;
        num2 = Math.floor(Math.random() * 20) + 1;
        answer = num1 + num2;
    }

    return {
      num1,
      num2,
      operation,
      answer,
      question: `${num1} ${operation} ${num2} = ?`
    };
  };

  // Initialize first problem
  useEffect(() => {
    setCurrentProblem(generateProblem());
  }, []);

  // Timer countdown
  useEffect(() => {
    if (timeLeft > 0 && !isGameOver) {
      const timer = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setIsGameOver(true);
    }
  }, [timeLeft, isGameOver]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!userAnswer.trim()) return;

    const isCorrect = parseInt(userAnswer) === currentProblem.answer;
    
    if (isCorrect) {
      setScore(prev => prev + 10);
      setProblemsSolved(prev => prev + 1);
      setFeedback('Correct! +10 points');
      
      // Generate new problem
      setTimeout(() => {
        setCurrentProblem(generateProblem());
        setUserAnswer('');
        setFeedback('');
      }, 1000);
    } else {
      setFeedback(`Incorrect! The answer was ${currentProblem.answer}`);
      setTimeout(() => {
        setUserAnswer('');
        setFeedback('');
      }, 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  if (isGameOver) {
    const reward = score >= 50 ? 0.0001 : 0;
    if (reward > 0) {
      setTimeout(() => onComplete(reward), 2000);
    }

    return (
      <div className="math-game-result">
        <h3>Time's Up!</h3>
        <div className="final-score">
          <p>Final Score: {score} points</p>
          <p>Problems Solved: {problemsSolved}</p>
        </div>
        {score >= 50 ? (
          <div className="game-complete">
            <FontAwesomeIcon icon={faCheck} />
            <h3>Congratulations! You won 0.0001 BTC!</h3>
            <p>Score: {score} points</p>
          </div>
        ) : (
          <div className="game-failed">
            <FontAwesomeIcon icon={faTimes} />
            <h3>Try again to win rewards!</h3>
            <p>You need at least 50 points to win.</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="math-game">
      <div className="game-header">
        <div className="game-info">
          <h3>Math Solver</h3>
          <p>Solve math problems quickly to earn points!</p>
        </div>
        <div className="game-stats">
          <div className="stat">
            <FontAwesomeIcon icon={faClock} />
            <span>{timeLeft}s</span>
          </div>
          <div className="stat">
            <span>Score: {score}</span>
          </div>
          <div className="stat">
            <span>Solved: {problemsSolved}</span>
          </div>
        </div>
      </div>

      <div className="problem-container">
        <div className="problem">
          <h2>{currentProblem?.question}</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="answer-form">
          <input
            type="number"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter your answer"
            className="answer-input"
            autoFocus
          />
          <button type="submit" className="btn btn-primary submit-btn">
            <FontAwesomeIcon icon={faCheck} />
            Submit
          </button>
        </form>
      </div>

      {feedback && (
        <div className={`feedback ${feedback.includes('Correct') ? 'correct' : 'incorrect'}`}>
          {feedback}
        </div>
      )}

      <div className="game-instructions">
        <p>• Solve as many problems as you can in 30 seconds</p>
        <p>• Each correct answer gives you 10 points</p>
        <p>• Get 50+ points to win 0.0001 BTC!</p>
      </div>
    </div>
  );
};

export default MathSolverGame; 