'use client';

import { useState } from 'react';
import './layout.css';

type Player = 'X' | 'O' | null;

type Scores = {
  X: number;
  O: number;
  draws: number;
};

const WINNING_LINES = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // main diagonal
  [2, 4, 6], // side diagonal
];

function calculateWinner(squares: Player[]): Player {
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default function Home() {
  // first state (null on all squares)
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  // turn state (X starts first)
  const [isXNext, setIsXNext] = useState<boolean>(true);
  // score state for X, O, and draws
  const [scores, setScores] = useState<Scores>({ X: 0, O: 0, draws: 0 });

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((square) => square !== null);
  const isGameOver = Boolean(winner || isDraw);

  // click handler
  const handleSquareClick = (index: number) => {
    // ignore filled squares or if there's already a winner
    if (board[index] || winner) return;

    const nextBoard = [...board];
    nextBoard[index] = isXNext ? 'X' : 'O';

    const nextWinner = calculateWinner(nextBoard);
    const nextIsDraw = !nextWinner && nextBoard.every((square) => square !== null);

    setBoard(nextBoard);
    setIsXNext(!isXNext);

    if (nextWinner) {
      setScores((prev) => ({
        ...prev,
        [nextWinner]: prev[nextWinner] + 1,
      }));
    } else if (nextIsDraw) {
      setScores((prev) => ({
        ...prev,
        draws: prev.draws + 1,
      }));
    }
  };

  // retry handler
  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  // reset scoreboard handler
  const handleResetScores = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setScores({ X: 0, O: 0, draws: 0 });
  };

  let statusText = `Turn: ${isXNext ? 'X' : 'O'}`;
  if (winner) {
    statusText = `Winner: ${winner}! 🎉`;
  } else if (isDraw) {
    statusText = 'Draw! 🤝';
  }

  return (
    <main className="game-container">
      <h1 className="game-title">Tic-Tac-Toe</h1>

      <section className="scoreboard" aria-label="Scoreboard">
        <div
          className={`score-card score-card--x ${
            !isGameOver && isXNext ? 'score-card--active-x' : ''
          }`.trim()}
        >
          <span className="score-label">Player X</span>
          <span className="score-value">{scores.X}</span>
        </div>

        <div className="score-card score-card--draw">
          <span className="score-label">Draws</span>
          <span className="score-value">{scores.draws}</span>
        </div>

        <div
          className={`score-card score-card--o ${
            !isGameOver && !isXNext ? 'score-card--active-o' : ''
          }`.trim()}
        >
          <span className="score-label">Player O</span>
          <span className="score-value">{scores.O}</span>
        </div>
      </section>

      <p className="game-status">{statusText}</p>

      <div className="game-board">
        {board.map((value, index) => (
          <button
            key={index}
            onClick={() => handleSquareClick(index)}
            className={`game-square ${
              value === 'X' ? 'game-square--x' : value === 'O' ? 'game-square--o' : ''
            }`.trim()}
          >
            {value}
          </button>
        ))}
      </div>

      <div className="game-actions">
        <button
          onClick={handleReset}
          className="reset-button"
        >
          Play Again
        </button>
        <button
          onClick={handleResetScores}
          className="reset-score-button"
        >
          Reset Score
        </button>
      </div>
    </main>
  );
}