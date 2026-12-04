import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Crown } from 'lucide-react';
import { Chess } from 'chess.js';
import ChessPiece from '../components/ChessPiece.jsx';

const SYMBOLS = {
  w: { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' },
  b: { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' },
};

const NAMES = {
  k: 'king',
  q: 'queen',
  r: 'rook',
  b: 'bishop',
  n: 'knight',
  p: 'pawn',
};

function describeGame(game, engineError) {
  if (game.isCheckmate()) {
    return game.turn() === 'w'
      ? 'Checkmate. The computer wins.'
      : 'Checkmate. You win!';
  }

  if (game.isStalemate()) return 'Draw by stalemate.';
  if (game.isThreefoldRepetition()) return 'Draw by repetition.';
  if (game.isInsufficientMaterial()) return 'Draw: insufficient material.';
  if (game.isDraw()) return 'Draw by the fifty-move rule.';

  if (engineError) return 'The computer paused. Retry its move.';

  if (game.turn() === 'b') {
    return game.isCheck()
      ? 'Black is in check. The computer is thinking…'
      : 'The computer is thinking…';
  }

  return game.isCheck()
    ? 'You are in check. Protect your king.'
    : 'Your turn. Select a white piece.';
}

export default function ChessActivity() {
  const gameRef = useRef(null);

  if (!gameRef.current) {
    gameRef.current = new Chess();
  }

  const [fen, setFen] = useState(() => gameRef.current.fen());
  const [selected, setSelected] = useState(null);
  const [level, setLevel] = useState('casual');
  const [promotion, setPromotion] = useState('q');
  const [engineError, setEngineError] = useState('');
  const [retry, setRetry] = useState(0);

  const game = gameRef.current;
  const gameOver = game.isGameOver();
  const computerTurn = game.turn() === 'b' && !gameOver;
  const history = game.history();
  const verboseHistory = game.history({ verbose: true });
  const lastMove = verboseHistory.at(-1);

  const possibleMoves = selected
    ? game.moves({ square: selected, verbose: true })
    : [];

  const destinations = new Set(
    possibleMoves.map((move) => move.to)
  );

  useEffect(() => {
    const currentGame = gameRef.current;

    if (currentGame.turn() !== 'b' || currentGame.isGameOver()) {
      return;
    }

    const position = currentGame.fen();
    let active = true;
    let worker;
    let timer;

    setEngineError('');

    function fail(message) {
      if (!active) return;
      active = false;
      clearTimeout(timer);
      worker?.terminate();
      setEngineError(message);
    }

    try {
      worker = new Worker(
        new URL('../workers/chess.worker.js', import.meta.url),
        { type: 'module' }
      );

      worker.onmessage = ({ data }) => {
        if (!active || gameRef.current.fen() !== position) return;

        if (data.error || !data.move) {
          fail(data.error || 'No computer move was returned.');
          return;
        }

        try {
          gameRef.current.move(data.move);
          active = false;
          clearTimeout(timer);
          worker.terminate();
          setSelected(null);
          setFen(gameRef.current.fen());
        } catch {
          fail('The computer returned an invalid move. Please retry.');
        }
      };

      worker.onerror = () => {
        fail('The chess worker could not run. Please retry.');
      };

      timer = setTimeout(() => {
        fail('The computer took too long. Please retry.');
      }, 12000);

      worker.postMessage({
        history: currentGame.history(),
        level,
      });
    } catch {
      fail('The chess worker could not start.');
    }

    return () => {
      active = false;
      clearTimeout(timer);
      worker?.terminate();
    };
  }, [fen, level, retry]);

  function clickSquare(square) {
    if (computerTurn || gameOver) return;

    const piece = game.get(square);

    if (piece?.color === 'w') {
      setSelected((previous) => previous === square ? null : square);
      return;
    }

    if (!selected) return;

    const chosenMove = possibleMoves.find(
      (move) =>
        move.to === square &&
        (!move.promotion || move.promotion === promotion)
    );

    if (!chosenMove) {
      setSelected(null);
      return;
    }

    game.move(chosenMove.san);
    setSelected(null);
    setEngineError('');
    setFen(game.fen());
  }

  function restart() {
    gameRef.current = new Chess();
    setSelected(null);
    setPromotion('q');
    setEngineError('');
    setFen(gameRef.current.fen());

    // Forces effect cleanup even if the starting position is unchanged.
    setRetry((value) => value + 1);
  }

  function moveBoardFocus(event, index) {
    const offsets = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -8,
      ArrowDown: 8,
    };

    if (!(event.key in offsets)) return;
    event.preventDefault();

    const next = index + offsets[event.key];

    if (next < 0 || next > 63) return;
    if (event.key === 'ArrowLeft' && index % 8 === 0) return;
    if (event.key === 'ArrowRight' && index % 8 === 7) return;

    const buttons = event.currentTarget.parentElement.querySelectorAll(
      '.chess-square'
    );

    buttons[next]?.focus();
  }

  const status = describeGame(game, engineError);

  return (
    <section className="shell ai-learning-page">
      <Link className="history-back" to="/learn-with-ai">
        <ArrowLeft size={17} aria-hidden="true" />
        All activities
      </Link>

      <div className="ai-learning-intro">
        <span className="ai-learning-label">
          <Crown size={18} aria-hidden="true" />
          Activity 05
        </span>

        <h1>One board. A new decision every move.</h1>

        <p className="ai-learning-description">
          Play White against a computer opponent. Select a piece to
          see its legal moves, then select a destination.
        </p>
      </div>

      <div className="chess-layout">
        <div className="chess-board-panel">
          <p className="chess-status" role="status">
            {status}
          </p>

          <div
            className="chess-board"
            role="group"
            aria-label="Chessboard. White plays from the bottom."
          >
            {game.board().flat().map((piece, index) => {
              const row = Math.floor(index / 8);
              const column = index % 8;
              const square = `${'abcdefgh'[column]}${8 - row}`;
              const isSelected = selected === square;
              const isTarget = destinations.has(square);
              const isLast =
                lastMove?.from === square || lastMove?.to === square;

              const label = piece
                ? `${square}, ${piece.color === 'w' ? 'white' : 'black'} ${NAMES[piece.type]}`
                : `${square}, empty`;

              return (
                <button
                  key={square}
                  type="button"
                  className={[
                    'chess-square',
                    (row + column) % 2 === 0 ? 'is-light' : 'is-dark',
                    isSelected ? 'is-selected' : '',
                    isLast ? 'is-last' : '',
                    isTarget ? 'is-target' : '',
                  ].join(' ')}
                  aria-label={`${label}${isTarget ? ', legal destination' : ''}`}
                  aria-pressed={isSelected}
                  aria-disabled={computerTurn || gameOver}
                  onClick={() => clickSquare(square)}
                  onKeyDown={(event) => moveBoardFocus(event, index)}
                >
                  {column === 0 && (
                    <span className="chess-rank" aria-hidden="true">
                      {8 - row}
                    </span>
                  )}

                  {piece && (
  <ChessPiece type={piece.type} color={piece.color} />
)}

                  {isTarget && (
                    <span className="chess-target" aria-hidden="true" />
                  )}

                  {row === 7 && (
                    <span className="chess-file" aria-hidden="true">
                      {'abcdefgh'[column]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {engineError && (
            <div className="history-error" role="alert">
              <p>{engineError}</p>
              <button
                type="button"
                className="debate-reset"
                onClick={() => setRetry((value) => value + 1)}
              >
                Retry computer move
              </button>
            </div>
          )}

          <p className="history-hint">
            Keyboard: use arrow keys between squares and Enter to select.
            To castle, select your king and its two-square destination.
          </p>
        </div>

        <aside className="chess-sidebar" aria-label="Game controls">
          <div className="history-result-panel">
            <h2>Your table</h2>

            <label className="history-label" htmlFor="chess-level">
              Computer search
            </label>

            <select
              id="chess-level"
              className="quiz-select"
              value={level}
              disabled={computerTurn}
              onChange={(event) => setLevel(event.target.value)}
            >
              <option value="casual">Casual — shorter search</option>
              <option value="thoughtful">Thoughtful — deeper search</option>
            </select>

            <label
              className="history-label chess-promotion-label"
              htmlFor="chess-promotion"
            >
              Promote my pawn to
            </label>

            <select
              id="chess-promotion"
              className="quiz-select"
              value={promotion}
              disabled={computerTurn || gameOver}
              onChange={(event) => setPromotion(event.target.value)}
            >
              <option value="q">Queen</option>
              <option value="r">Rook</option>
              <option value="b">Bishop</option>
              <option value="n">Knight</option>
            </select>

            <p className="history-hint">
              Choose before moving a pawn to the final rank.
            </p>

            <button
              type="button"
              className="history-submit"
              onClick={restart}
            >
              Start new game
            </button>
          </div>

          <div className="history-result-panel">
            <h2>Move history</h2>

            {history.length === 0 ? (
              <p>Make your first move to begin.</p>
            ) : (
              <ol className="chess-moves">
                {Array.from(
                  { length: Math.ceil(history.length / 2) },
                  (_, index) => (
                    <li key={index}>
                      <span>{history[index * 2]}</span>
                      <span>{history[index * 2 + 1] || '…'}</span>
                    </li>
                  )
                )}
              </ol>
            )}
          </div>

          <p className="history-hint">
            A casual search-based opponent. This game stays in memory
            and clears when you leave or refresh the page.
          </p>
        </aside>
      </div>
    </section>
  );
}