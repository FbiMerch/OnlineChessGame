import { Piece } from './Piece.js';

export class Board {
    constructor() {
        this.grid = Array(8).fill(null).map(() => Array(8).fill(null));
        this.setupBoard();
    }

    setupBoard() {
        const symbols = {
            white: { pawn: '♙', rook: '♖', knight: '♘', bishop: '♗', queen: '♕', king: '♔' },
            black: { pawn: '♟', rook: '♜', knight: '♞', bishop: '♝', queen: '♛', king: '♚' }
        };

        const setupRow = (row, color) => {
            const order = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'];
            order.forEach((type, col) => {
                this.grid[row][col] = new Piece(color, type, symbols[color][type]);
            });
        };

        setupRow(0, 'black');
        for (let c = 0; c < 8; c++) this.grid[1][c] = new Piece('black', 'pawn', symbols.black.pawn);

        for (let c = 0; c < 8; c++) this.grid[6][c] = new Piece('white', 'pawn', symbols.white.pawn);
        setupRow(7, 'white');
    }

    getPiece(row, col) {
        return this.grid[row][col];
    }

    movePiece(from, to) {
        const piece = this.grid[from.row][from.col];
        const captured = this.grid[to.row][to.col];
        this.grid[to.row][to.col] = piece;
        this.grid[from.row][from.col] = null;
        return captured;
    }
}