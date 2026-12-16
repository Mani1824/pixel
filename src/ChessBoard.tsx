
import { useState } from "react";
import { Chess, type Square } from "chess.js";

const symbols: Record<string, string> = {
  wk: "♔", wq: "♕", wr: "♖", wb: "♗", wn: "♘", wp: "♙",
  bk: "♚", bq: "♛", br: "♜", bb: "♝", bn: "♞", bp: "♟"
};

const values: Record<string, number> = {
  p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000
};

function evaluate(game: Chess): number {
  if (game.isCheckmate()) {
    return game.turn() === "w" ? -100000 : 100000;
  }

  let score = 0;

  for (const row of game.board()) {
    for (const piece of row) {
      if (piece) {
        score += values[piece.type] * (piece.color === "w" ? 1 : -1);
      }
    }
  }

  return score;
}

function search(game: Chess, depth: number, alpha: number, beta: number, maximizing: boolean): number {
  if (depth === 0 || game.isGameOver()) return evaluate(game);

  const moves = game.moves({ verbose: true });

  if (maximizing) {
    let best = -Infinity;

    for (const move of moves) {
      const next = new Chess(game.fen());
      next.move(move);
      best = Math.max(best, search(next, depth - 1, alpha, beta, false));
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }

    return best;
  }

  let best = Infinity;

  for (const move of moves) {
    const next = new Chess(game.fen());
    next.move(move);
    best = Math.min(best, search(next, depth - 1, alpha, beta, true));
    beta = Math.min(beta, best);
    if (beta <= alpha) break;
  }

  return best;
}

function getAIMove(game: Chess) {
  const moves = game.moves({ verbose: true });
  let bestMove = moves[0];
  let bestScore = Infinity;

  for (const move of moves) {
    const next = new Chess(game.fen());
    next.move(move);

    const score = search(next, 2, -Infinity, Infinity, true);

    if (score < bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
}

export default function ChessBoard() {
  const [game, setGame] = useState(() => new Chess());
  const [selected, setSelected] = useState<Square | null>(null);
  const [thinking, setThinking] = useState(false);
  const [message, setMessage] = useState("Your turn — White");

  function updateMessage(position: Chess) {
    if (position.isCheckmate()) {
      setMessage(position.turn() === "w" ? "AI wins!" : "You win!");
    } else if (position.isDraw()) {
      setMessage("Game drawn!");
    } else if (position.isCheck()) {
      setMessage("Check!");
    } else {
      setMessage(position.turn() === "w" ? "Your turn — White" : "AI turn — Black");
    }
  }

  function playMove(square: Square) {
    if (thinking || game.turn() !== "w" || game.isGameOver()) return;

    if (!selected) {
      if (game.get(square)?.color === "w") setSelected(square);
      return;
    }

    const legal = game.moves({ square: selected, verbose: true });
    const chosen = legal.find(move => move.to === square);

    if (!chosen) {
      setSelected(game.get(square)?.color === "w" ? square : null);
      return;
    }

    const next = new Chess(game.fen());
    next.move({ from: selected, to: square, promotion: "q" });
    setSelected(null);
    setGame(next);

    if (next.isGameOver()) {
      updateMessage(next);
      return;
    }

    setThinking(true);
    setMessage("AI is thinking...");

    setTimeout(() => {
      const aiMove = getAIMove(next);

      if (aiMove) {
        const afterAI = new Chess(next.fen());
        afterAI.move(aiMove);
        setGame(afterAI);
        updateMessage(afterAI);
      }

      setThinking(false);
    }, 150);
  }

  function restart() {
    setGame(new Chess());
    setSelected(null);
    setThinking(false);
    setMessage("Your turn — White");
  }

  return (
    <div className="chess-container">
      <h2>Pixie Chess Practice</h2>
      <p>{message}</p>

      <div className="chess-board">
        {game.board().map((row, r) =>
          row.map((piece, c) => {
            const square = `${"abcdefgh"[c]}${8 - r}` as Square;

            return (
              <button
                key={square}
                className={`square ${(r + c) % 2 ? "dark" : "light"} ${
                  selected === square ? "selected" : ""
                }`}
                onClick={() => playMove(square)}
                disabled={thinking || game.turn() !== "w"}
                aria-label={square}
              >
                {piece ? symbols[piece.color + piece.type] : ""}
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
