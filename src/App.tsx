
import ChessBoard from "./ChessBoard";
import "./ChessBoard.css";
import "./style.css";

export default function App() {
  return (
    <main>
      <header>
        <h1>♟ Pixie Chess Practice</h1>
        <p>Practice chess and prepare for Pixie abilities.</p>
      </header>

      <ChessBoard />

      <footer>
        Pixie Chess AI · Experimental practice project
      </footer>
    </main>
  );
}
