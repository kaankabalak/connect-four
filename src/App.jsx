import { useEffect, useState } from "react";
import "./App.css";

const RED = "red";
const YELLOW = "yellow";

const RED_WIN_TEXT = Array(4).fill(RED).join("");
const YELLOW_WIN_TEXT = Array(4).fill(YELLOW).join("");

function App() {
  const [currentTurn, setCurrentTurn] = useState(RED);
  const [board, setBoard] = useState([
    ["", "", "", "", "", "", ""],
    ["", "", "", "", "", "", ""],
    ["", "", "", "", "", "", ""],
    ["", "", "", "", "", "", ""],
    ["", "", "", "", "", "", ""],
    ["", "", "", "", "", "", ""],
  ]);

  useEffect(() => {
    calculateWin();
  }, [board]);

  function displayWinText(text, includes = false) {
    if (includes) {
      if (text.includes(RED_WIN_TEXT)) {
        alert("Red wins!");
      } else if (text.includes(YELLOW_WIN_TEXT)) {
        alert("Yellow wins!");
      }
    } else {
      if (text === RED_WIN_TEXT) {
        alert("Red wins!");
      } else if (text === YELLOW_WIN_TEXT) {
        alert("Yellow wins!");
      }
    }
  }

  function calculateWin() {
    for (let row = 0; row < 6; row++) {
      // horizontal
      displayWinText(board[row].join(""), true);
      for (let column = 0; column < 7; column++) {
        if (row >= 3) {
          // vertical
          const vertical = board[row - 3][column] + board[row - 2][column] + board[row - 1][column] + board[row][column];
          displayWinText(vertical);
          if (column <= 3) {
            // left diagonal
            const leftDiagonal = board[row][column] + board[row - 1][column + 1] + board[row - 2][column + 2] + board[row - 3][column + 3];
            displayWinText(leftDiagonal);
          }
        } else if (column <= 3) {
          // right diagonal
          const rightDiagonal = board[row][column] + board[row + 1][column + 1] + board[row + 2][column + 2] + board[row + 3][column + 3];
          displayWinText(rightDiagonal);
        }
      }
    }
  }

  function toggleTurn() {
    if (currentTurn === YELLOW) {
      setCurrentTurn(RED);
    } else if (currentTurn === RED) {
      setCurrentTurn(YELLOW);
    }
  }

  function onButtonClick(index) {
    setBoard((oldBoard) => {
      const nextBoard = structuredClone(oldBoard);
      let rowNum = 5;
      while (rowNum > -1 && nextBoard[rowNum][index] !== "") {
        rowNum--;
      }
      if (rowNum > -1) {
        nextBoard[rowNum][index] = currentTurn;
        toggleTurn();
        return nextBoard;
      } else {
        return oldBoard;
      }
    });
  }

  return (
    <div className="container">
      <div className="arrows">
        {Array(7)
          .fill("⬇")
          .map((arrow, index) => (
            <button
              className={`arrow arrow-${currentTurn}`}
              onClick={() => onButtonClick(index)}
            >
              {arrow}
            </button>
          ))}
      </div>
      <div className="board">
        {board.map((row) => (
          <div className="row">
            {row.map((cell) => (
              <div
                className={`cell ${cell !== "" ? "cell-" + cell : ""}`}
              ></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
