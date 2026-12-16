
import { useState } from "react";
import { Chess } from "chess.js";

const symbols: Record<string, string> = {
  wk: "♔", wq: "♕", wr: "♖", wb: "♗", wn: "♘", wp: "♙",
  bk: "♚", bq: "♛", br: "♜", bb: "♝", bn: "♞", bp: "♟"
};

export default function ChessBoard() {
  const [game, setGame] = useState(() => new Chess());
  const [selected, setSelected] = useState<string | null>(null);
  const [message, setMessage] = useState("Your turn — White");

  function playMove(square: string) {
    if (!selected) {
      if (game.get(square as any)?.color === "w" && game.turn() === "w") {
        setSelected(square);
      }
      return;
    }

    try {
      const next = new Chess(game.fen());
      next.move({ from: selected, to: square, promotion: "q" });
      setGame(next);
      setSelected(null);

      if (next.isGameOver()) {
        setMessage(
          next.isCheckmate()
            ? "Checkmate!"
            : "Game over — draw!"
        );
      } else {
        setMessage(next.isCheck() ? "Check!" : "Your turn — White");
      }
    } catch {
      setSelected(
        game.get(square as any)?.color === "w" ? square : null
      );
    }
  }

  function restart() {
    setGame(new Chess());
    setSelected(null);
    setMessage("Your turn — White");
  }

  return (
    <div className="chess-container">
      <h2>Pixie Chess Practice</h2>
      <p>{message}</p>

      <div className="chess-board">
        {game.board().map((row, r) =>
          row.map((piece, c) => {
            const square = `${"abcdefgh"[c]}${8 - r}`;
            const isDark = (r + c) % 2 === 1;
            const isSelected = selected === square;

            return (
              <button
                key={square}
                className={`square ${isDark ? "dark" : "light"} ${
                  isSelected ? "selected" : ""
                }`}
                onClick={() => playMove(square)}
                aria-label={square}
              >
                {piece
                  ? symbols[piece.color + piece.type]
                  : ""}
              </button>
            );
          })
        )}
      </div>

      <button className="restart-button" onClick={restart}>
        Restart Game
      </button>
    </div>
  );
}
