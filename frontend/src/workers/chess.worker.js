import { Chess } from 'chess.js';

const VALUES = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 0,
};

const TIME_LIMIT = Symbol('time-limit');

function evaluate(game) {
  let score = 0;

  for (const row of game.board()) {
    for (const piece of row) {
      if (!piece) continue;

      const file = piece.square.charCodeAt(0) - 97;
      const rank = Number(piece.square[1]) - 1;

      const centrality =
        3.5 - Math.abs(file - 3.5) +
        3.5 - Math.abs(rank - 3.5);

      let bonus = 0;

      if (piece.type === 'n' || piece.type === 'b') {
        bonus = centrality * 8;
      }

      if (piece.type === 'p') {
        const advancement =
          piece.color === 'w' ? rank - 1 : 6 - rank;

        bonus = advancement * 7 + centrality * 2;
      }

      const value = VALUES[piece.type] + bonus;
      score += piece.color === 'w' ? value : -value;
    }
  }

  return game.turn() === 'w' ? score : -score;
}

function orderedMoves(game) {
  function priority(move) {
    const capture = move.captured
      ? VALUES[move.captured] * 10 - VALUES[move.piece]
      : 0;

    return capture + (move.promotion ? VALUES[move.promotion] : 0);
  }

  return game
    .moves({ verbose: true })
    .sort((a, b) => priority(b) - priority(a));
}

function search(game, depth, alpha, beta, ply, deadline) {
  if (performance.now() > deadline) throw TIME_LIMIT;

  if (game.isCheckmate()) return -100000 + ply;
  if (game.isDraw()) return 0;
  if (depth === 0) return evaluate(game);

  let best = -Infinity;

  for (const move of orderedMoves(game)) {
    game.move(move.san);

    let value;

    try {
      value = -search(
        game,
        depth - 1,
        -beta,
        -alpha,
        ply + 1,
        deadline
      );
    } finally {
      game.undo();
    }

    best = Math.max(best, value);
    alpha = Math.max(alpha, value);

    if (alpha >= beta) break;
  }

  return best;
}

self.onmessage = ({ data }) => {
  try {
    const game = new Chess();

    // Replaying history preserves repetition detection.
    for (const move of data.history) {
      game.move(move);
    }

    if (game.isGameOver()) {
      self.postMessage({ move: null });
      return;
    }

    const moves = orderedMoves(game);
    let bestMove = moves[0].san;
    let completedDepth = 0;

    const maxDepth = data.level === 'thoughtful' ? 3 : 2;
    const deadline = performance.now() + (
      data.level === 'thoughtful' ? 2200 : 900
    );

    // Keep the result of the last fully completed search.
    for (let depth = 1; depth <= maxDepth; depth += 1) {
      let iterationBest = bestMove;
      let bestScore = -Infinity;

      try {
        for (const move of moves) {
          game.move(move.san);

          let score;

          try {
            score = -search(
              game,
              depth - 1,
              -Infinity,
              Infinity,
              1,
              deadline
            );
          } finally {
            game.undo();
          }

          if (score > bestScore) {
            bestScore = score;
            iterationBest = move.san;
          }
        }

        bestMove = iterationBest;
        completedDepth = depth;
      } catch (error) {
        if (error !== TIME_LIMIT) throw error;
        break;
      }
    }

    self.postMessage({
      move: bestMove,
      depth: completedDepth,
    });
  } catch {
    self.postMessage({
      error: 'The computer could not calculate a move.',
    });
  }
};