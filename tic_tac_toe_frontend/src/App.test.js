import { render, screen, fireEvent } from '@testing-library/react';
import App, { calculateWinner } from './App';

describe('calculateWinner', () => {
  test('detects row win', () => {
    const squares = ['X', 'X', 'X', null, null, null, null, null, null];
    expect(calculateWinner(squares)).toEqual({ winner: 'X', line: [0,1,2] });
  });

  test('detects diagonal win', () => {
    const squares = ['O', null, 'X', null, 'O', null, 'X', null, 'O'];
    expect(calculateWinner(squares)).toEqual({ winner: 'O', line: [0,4,8] });
  });

  test('returns null for no winner', () => {
    const squares = Array(9).fill(null);
    expect(calculateWinner(squares)).toBeNull();
  });
});

describe('Tic Tac Toe interactions', () => {
  test('places a move and alternates turns', () => {
    render(<App />);
    const squares = screen.getAllByTestId('square');

    fireEvent.click(squares[0]);
    expect(squares[0]).toHaveTextContent('X');

    fireEvent.click(squares[1]);
    expect(squares[1]).toHaveTextContent('O');
  });

  test('prevents moves after game over', () => {
    render(<App />);
    const squares = screen.getAllByTestId('square');

    // X wins top row
    fireEvent.click(squares[0]); // X
    fireEvent.click(squares[3]); // O
    fireEvent.click(squares[1]); // X
    fireEvent.click(squares[4]); // O
    fireEvent.click(squares[2]); // X - win

    // further clicks should not change content
    fireEvent.click(squares[5]);
    expect(squares[5]).toHaveTextContent('');
  });

  test('reset clears the board', () => {
    render(<App />);
    const squares = screen.getAllByTestId('square');

    fireEvent.click(squares[0]); // X
    fireEvent.click(squares[1]); // O

    fireEvent.click(screen.getByTestId('reset'));

    squares.forEach((sq) => {
      expect(sq).toHaveTextContent('');
    });
    // Status should show X turn after reset
    expect(screen.getByTestId('status')).toHaveTextContent(/Turn: X/i);
  });
});
