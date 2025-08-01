import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCalculator, 
  faDice, 
  faPuzzlePiece, 
  faTrophy,
  faPlay,
  faTimes,
  faCheck,
  faTimes as faX
} from '@fortawesome/free-solid-svg-icons';
import MathSolverGame from './MathSolverGame';
import './Games.css';

const Games = () => {
  const { updateBalance } = useAuth();
  const [selectedGame, setSelectedGame] = useState(null);
  const [showGameModal, setShowGameModal] = useState(false);

  const games = [
    {
      id: 'math-solver',
      title: 'Math Solver',
      description: 'Solve math problems to earn crypto rewards',
      icon: faCalculator,
      difficulty: 'Easy',
      reward: '0.0001 BTC',
      color: '#e94560'
    },
    {
      id: 'crypto-dice',
      title: 'Crypto Dice',
      description: 'Roll the dice and win big rewards',
      icon: faDice,
      difficulty: 'Medium',
      reward: '0.0002 BTC',
      color: '#d63384'
    },
    {
      id: 'puzzle-master',
      title: 'Puzzle Master',
      description: 'Complete puzzles to unlock rewards',
      icon: faPuzzlePiece,
      difficulty: 'Hard',
      reward: '0.0003 BTC',
      color: '#28a745'
    },
    {
      id: 'crypto-quiz',
      title: 'Crypto Quiz',
      description: 'Test your crypto knowledge',
      icon: faTrophy,
      difficulty: 'Medium',
      reward: '0.0002 BTC',
      color: '#ffc107'
    }
  ];

  const handleGameSelect = (game) => {
    setSelectedGame(game);
    setShowGameModal(true);
  };

  const handleCloseGame = () => {
    setShowGameModal(false);
    setSelectedGame(null);
  };

  const handleGameComplete = (reward) => {
    updateBalance(reward);
    handleCloseGame();
  };

  const renderGameContent = () => {
    switch (selectedGame?.id) {
      case 'math-solver':
        return <MathSolverGame onComplete={handleGameComplete} />;
      case 'crypto-dice':
        return <CryptoDiceGame onComplete={handleGameComplete} />;
      case 'puzzle-master':
        return <PuzzleMasterGame onComplete={handleGameComplete} />;
      case 'crypto-quiz':
        return <CryptoQuizGame onComplete={handleGameComplete} />;
      default:
        return null;
    }
  };

  return (
    <div className="games">
      <div className="container">
        {/* Header */}
        <div className="games-header">
          <h1 className="gradient-text">Crypto Games</h1>
          <p>Play games and earn cryptocurrency rewards</p>
        </div>

        {/* Games Grid */}
        <div className="games-grid">
          {games.map((game) => (
            <div key={game.id} className="game-card card">
              <div className="game-icon" style={{ backgroundColor: game.color }}>
                <FontAwesomeIcon icon={game.icon} />
              </div>
              <div className="game-content">
                <h3>{game.title}</h3>
                <p>{game.description}</p>
                <div className="game-meta">
                  <span className="difficulty">{game.difficulty}</span>
                  <span className="reward">{game.reward}</span>
                </div>
              </div>
              <button
                className="btn btn-primary play-btn"
                onClick={() => handleGameSelect(game)}
              >
                <FontAwesomeIcon icon={faPlay} />
                Play Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Game Modal */}
      {showGameModal && selectedGame && (
        <div className="game-modal">
          <div className="game-modal-content glass">
            <div className="game-modal-header">
              <h2>{selectedGame.title}</h2>
              <button 
                className="close-btn"
                onClick={handleCloseGame}
              >
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
            <div className="game-modal-body">
              {renderGameContent()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Crypto Dice Game Component
const CryptoDiceGame = ({ onComplete }) => {
  const [diceValue, setDiceValue] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const [score, setScore] = useState(0);

  const rollDice = () => {
    setIsRolling(true);
    setTimeout(() => {
      const newValue = Math.floor(Math.random() * 6) + 1;
      setDiceValue(newValue);
      setIsRolling(false);
      setScore(prev => prev + newValue);
      
      if (score + newValue >= 20) {
        onComplete(0.0002);
      }
    }, 1000);
  };

  return (
    <div className="dice-game">
      <div className="game-info">
        <p>Roll the dice and reach 20 points to win!</p>
        <div className="score">Score: {score}/20</div>
      </div>
      
      <div className="dice-container">
        <div className={`dice ${isRolling ? 'rolling' : ''}`}>
          {diceValue || '?'}
        </div>
      </div>
      
      <button 
        className="btn btn-primary"
        onClick={rollDice}
        disabled={isRolling || score >= 20}
      >
        {isRolling ? 'Rolling...' : 'Roll Dice'}
      </button>
      
      {score >= 20 && (
        <div className="game-complete">
          <FontAwesomeIcon icon={faTrophy} />
          <h3>Congratulations! You won 0.0002 BTC!</h3>
        </div>
      )}
    </div>
  );
};

// Puzzle Master Game Component
const PuzzleMasterGame = ({ onComplete }) => {
  const [puzzle, setPuzzle] = useState(['1', '2', '3', '4', '5', '6', '7', '8', '']);
  const [moves, setMoves] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const moveTile = (index) => {
    const emptyIndex = puzzle.indexOf('');
    const newPuzzle = [...puzzle];
    
    // Check if tile can move
    if (
      (index === emptyIndex - 1 && index % 3 !== 2) ||
      (index === emptyIndex + 1 && index % 3 !== 0) ||
      index === emptyIndex - 3 ||
      index === emptyIndex + 3
    ) {
      [newPuzzle[index], newPuzzle[emptyIndex]] = [newPuzzle[emptyIndex], newPuzzle[index]];
      setPuzzle(newPuzzle);
      setMoves(prev => prev + 1);
      
      // Check if puzzle is complete
      if (newPuzzle.slice(0, -1).every((tile, i) => tile === String(i + 1))) {
        setIsComplete(true);
        onComplete(0.0003);
      }
    }
  };

  return (
    <div className="puzzle-game">
      <div className="game-info">
        <p>Arrange the numbers in order to win!</p>
        <div className="moves">Moves: {moves}</div>
      </div>
      
      <div className="puzzle-grid">
        {puzzle.map((tile, index) => (
          <button
            key={index}
            className={`puzzle-tile ${tile === '' ? 'empty' : ''}`}
            onClick={() => moveTile(index)}
            disabled={tile === ''}
          >
            {tile}
          </button>
        ))}
      </div>
      
      {isComplete && (
        <div className="game-complete">
          <FontAwesomeIcon icon={faTrophy} />
          <h3>Puzzle Complete! You won 0.0003 BTC!</h3>
        </div>
      )}
    </div>
  );
};

// Crypto Quiz Game Component
const CryptoQuizGame = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      question: 'What is Bitcoin?',
      options: ['A digital currency', 'A physical coin', 'A bank account', 'A credit card'],
      correct: 0
    },
    {
      question: 'Who created Bitcoin?',
      options: ['Satoshi Nakamoto', 'Elon Musk', 'Mark Zuckerberg', 'Bill Gates'],
      correct: 0
    },
    {
      question: 'What is blockchain?',
      options: ['A type of cryptocurrency', 'A distributed ledger', 'A bank', 'A computer'],
      correct: 1
    }
  ];

  const handleAnswer = (selectedAnswer) => {
    if (selectedAnswer === questions[currentQuestion].correct) {
      setScore(prev => prev + 1);
    }
    
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResult(true);
      if (score + (selectedAnswer === questions[currentQuestion].correct ? 1 : 0) >= 2) {
        onComplete(0.0002);
      }
    }
  };

  if (showResult) {
    return (
      <div className="quiz-result">
        <h3>Quiz Complete!</h3>
        <p>Your score: {score}/{questions.length}</p>
        {score >= 2 ? (
          <div className="game-complete">
            <FontAwesomeIcon icon={faTrophy} />
            <p>Congratulations! You won 0.0002 BTC!</p>
          </div>
        ) : (
          <p>Try again to win rewards!</p>
        )}
      </div>
    );
  }

  return (
    <div className="quiz-game">
      <div className="question">
        <h3>Question {currentQuestion + 1}/{questions.length}</h3>
        <p>{questions[currentQuestion].question}</p>
      </div>
      
      <div className="options">
        {questions[currentQuestion].options.map((option, index) => (
          <button
            key={index}
            className="btn btn-secondary option-btn"
            onClick={() => handleAnswer(index)}
          >
            {option}
          </button>
        ))}
      </div>
      
      <div className="progress">
        Score: {score}/{currentQuestion + 1}
      </div>
    </div>
  );
};

export default Games; 