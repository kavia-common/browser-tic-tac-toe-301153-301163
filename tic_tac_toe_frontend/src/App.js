import React, { useMemo, useState } from 'react';
import './App.css';

/**
 * Ocean Professional themed Tic Tac Toe
 * - Primary #2563EB, Secondary/Success #F59E0B, Error #EF4444
 * - Background #f9fafb, Surface #ffffff, Text #111827
 */

// Utility: Winning lines for Tic Tac Toe
const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // rows
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // columns
  [0, 4, 8],
  [2, 4, 6], // diagonals
];

/**
 * Calculate the winner for a given board state.
 * Returns {winner: 'X'|'O', line: [a,b,c]} or null if no winner.
 */
// PUBLIC_INTERFACE
export function calculateWinner(squares) {
  /** Determine if there's a winner and return info, otherwise null. */
  for (const [a, b, c] of WIN_LINES) {
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

/**
 * Square component - a single cell in the board.
 */
function Square({ value, onClick, highlight, disabled, index }) {
  return (
    <button
      className={`ttt-square ${highlight ? 'ttt-square--win' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={`Cell ${index + 1}, ${value ? (value === 'X' ? 'X' : 'O') : 'empty'}`}
      aria-pressed={Boolean(value)}
      role="gridcell"
      data-testid="square"
      data-value={value || ''}
    >
      {value}
    </button>
  );
}

/**
 * Board component - 3x3 grid of squares.
 */
function Board({ squares, onSquareClick, winningLine, gameOver }) {
  const renderSquare = (i) => {
    const isHighlighted = winningLine?.includes(i);
    return (
      <Square
        key={i}
        index={i}
        value={squares[i]}
        onClick={() => onSquareClick(i)}
        highlight={isHighlighted}
        disabled={gameOver || Boolean(squares[i])}
      />
    );
  };

  const rows = [0, 1, 2].map((r) => (
    <div className="ttt-row" role="row" aria-rowindex={r + 1} key={`row-${r}`}>
      {renderSquare(r * 3 + 0)}
      {renderSquare(r * 3 + 1)}
      {renderSquare(r * 3 + 2)}
    </div>
  ));

  return (
    <div
      className="ttt-board"
      role="grid"
      aria-label="Tic Tac Toe board"
      aria-rowcount={3}
      aria-colcount={3}
    >
      {rows}
    </div>
  );
}

/**
 * Game component - handles state and game controls.
 */
function Game() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [gameId, setGameId] = useState(1); // force key to reset transitions

  const result = useMemo(() => calculateWinner(squares), [squares]);
  const isBoardFull = useMemo(() => squares.every(Boolean), [squares]);
  const isTie = !result && isBoardFull;
  const currentPlayer = xIsNext ? 'X' : 'O';
  const gameOver = Boolean(result) || isTie;

  const statusText = result
    ? `Winner: ${result.winner}`
    : isTie
    ? `It's a tie!`
    : `Turn: ${currentPlayer}`;

  function handleSquareClick(i) {
    if (squares[i] || gameOver) return;
    const next = squares.slice();
    next[i] = currentPlayer;
    setSquares(next);
    setXIsNext(!xIsNext);
  }

  function handleReset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    // keep gameId same so mild animation remains
  }

  function handleNewGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setGameId((id) => id + 1);
  }

  return (
    <div className="ttt-container" role="main" aria-label="Tic Tac Toe game">
      <div className="ttt-card" key={`game-${gameId}`}>
        <div className="ttt-header">
          <h1 className="ttt-title">Tic Tac Toe</h1>
          <p
            className={`ttt-status ${
              result ? 'ttt-status--success' : isTie ? 'ttt-status--warning' : ''
            }`}
            data-testid="status"
            role="status"
            aria-live="polite"
          >
            {statusText}
          </p>
        </div>

        <Board
          squares={squares}
          onSquareClick={handleSquareClick}
          winningLine={result?.line}
          gameOver={gameOver}
        />

        <div className="ttt-controls">
          <button
            className="btn btn-secondary"
            onClick={handleReset}
            data-testid="reset"
          >
            Reset
          </button>
          <button
            className="btn btn-primary"
            onClick={handleNewGame}
            data-testid="new-game"
          >
            New Game
          </button>
        </div>

        <div className="ttt-legend">
          <span className="legend-dot legend-x" aria-hidden>●</span> X
          <span className="legend-sep">/</span>
          <span className="legend-dot legend-o" aria-hidden>●</span> O
        </div>
      </div>
    </div>
  );
}

// PUBLIC_INTERFACE
function App() {
  /** Root App rendering the Game with Ocean Professional theme. */
  return <Game />;
}

export default App;
