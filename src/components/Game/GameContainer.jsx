import { useState } from "react";
import GameLayout from "./GameLayout";

const GameContainer = () => {
  const [field, setField] = useState(["", "", "", "", "", "", "", "", ""]);

  const WIN_PATTERNS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [isGameEnded, setIsGameEnded] = useState(false);
  const [isDraw, setIsDraw] = useState(false);

  const handleRestart = () => {
    setField(["", "", "", "", "", "", "", "", ""]);
    setCurrentPlayer("X");
    setIsGameEnded(false);
    setIsDraw(false);
  };

  const handleCellClick = (index) => {
    if (isGameEnded || field[index] !== "") return;

    const newField = [...field];
    newField[index] = currentPlayer;

    setField(newField);

    const hasWinner = WIN_PATTERNS.some((pattern) => {
      const [a, b, c] = pattern;
      return (
        newField[a] !== "" &&
        newField[a] === newField[b] &&
        newField[b] === newField[c]
      );
    });

    if (hasWinner) {
      setIsGameEnded(true);
      return;
    }

    const isBoardFull = newField.every((cell) => cell !== "");

    if (!hasWinner && isBoardFull) {
      setIsDraw(true);
      setIsGameEnded(true);
      return;
    }

    setCurrentPlayer(currentPlayer === "X" ? "0" : "X");
  };

  return (
    <GameLayout
      field={field}
      currentPlayer={currentPlayer}
      isGameEnded={isGameEnded}
      isDraw={isDraw}
      onCellClick={handleCellClick}
      onRestart={handleRestart}
    />
  );
};

export default GameContainer;
