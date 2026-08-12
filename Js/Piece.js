export class Piece {
    constructor(color, type, symbol) {
        this.color = color; // 'white' or 'black'
        this.type = type;   // 'pawn', 'rook', 'knight', 'bishop', 'queen', 'king'
        this.symbol = symbol;
    }

    getValidMoves(row, col, board) {
        const moves = [];
        // Generic ray tracing helper for Rook, Bishop, Queen
        const addDirections = (directions) => {
            for (let [dr, dc] of directions) {
                let r = row + dr;
                let c = col + dc;
                while (r >= 0 && r < 8 && c >= 0 && c < 8) {
                    const target = board[r][c];
                    if (!target) {
                        moves.push({ row: r, col: c });
                    } else {
                        if (target.color !== this.color) {
                            moves.push({ row: r, col: c });
                        }
                        break;
                    }
                    r += dr;
                    c += dc;
                }
            }
        };

        if (this.type === 'pawn') {
            const dir = this.color === 'white' ? -1 : 1;
            const startRow = this.color === 'white' ? 6 : 1;

            // Forward move
            if (board[row + dir] && !board[row + dir][col]) {
                moves.push({ row: row + dir, col });
                if (row === startRow && !board[row + 2 * dir][col]) {
                    moves.push({ row: row + 2 * dir, col });
                }
            }
            // Captures
            for (let dc of [-1, 1]) {
                const r = row + dir;
                const c = col + dc;
                if (r >= 0 && r < 8 && c >= 0 && c < 8 && board[r][c] && board[r][c].color !== this.color) {
                    moves.push({ row: r, col: c });
                }
            }
        } else if (this.type === 'rook') {
            addDirections([[-1, 0], [1, 0], [0, -1], [0, 1]]);
        } else if (this.type === 'bishop') {
            addDirections([[-1, -1], [-1, 1], [1, -1], [1, 1]]);
        } else if (this.type === 'queen') {
            addDirections([[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]]);
        } else if (this.type === 'knight') {
            const offsets = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
            for (let [dr, dc] of offsets) {
                const r = row + dr, c = col + dc;
                if (r >= 0 && r < 8 && c >= 0 && c < 8) {
                    if (!board[r][c] || board[r][c].color !== this.color) {
                        moves.push({ row: r, col: c });
                    }
                }
            }
        } else if (this.type === 'king') {
            const offsets = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
            for (let [dr, dc] of offsets) {
                const r = row + dr, c = col + dc;
                if (r >= 0 && r < 8 && c >= 0 && c < 8) {
                    if (!board[r][c] || board[r][c].color !== this.color) {
                        moves.push({ row: r, col: c });
                    }
                }
            }
        }
        return moves;
    }
}