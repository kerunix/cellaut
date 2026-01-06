export default function createBoard(boardHeight: number, boardWidth: number): Board {
  const board: Board = [];
  for (let row = 0; row < boardHeight; ++row) {
    const col = Array.from<number>({ length: boardWidth }).fill(0);
    board.push(col);
  }
  return board;
}
