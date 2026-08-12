import { Board } from './Board.js';

export class Game {
    constructor() {
        this.board = new Board();
        this.turn = 'white';
        this.selectedSquare = null;
        this.validMoves = [];
        this.captured = { white: [], black: [] };
        this.history = [];
        this.initDOM();
        this.render();
    }

    initDOM() {
        this.boardEl = document.getElementById('chess-board');
        this.statusEl = document.getElementById('status-panel');
        this.capturedWhiteEl = document.getElementById('captured-white');
        this.capturedBlackEl = document.getElementById('captured-black');
        this.historyEl = document.getElementById('move-history');

        document.getElementById('reset-btn').addEventListener('click', () => this.restart());
    }

    render() {
        this.boardEl.innerHTML = '';
        this.statusEl.textContent = `Turn: ${this.turn.toUpperCase()}`;

        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const squareEl = document.createElement('div');
                squareEl.className = `square ${(r + c) % 2 === 0 ? 'light' : 'dark'}`;
                squareEl.dataset.row = r;
                squareEl.dataset.col = c;

                const piece = this.board.getPiece(r, c);
                if (piece) {
                    const pieceEl = document.createElement('span');
                    pieceEl.className = 'piece';
                    pieceEl.textContent = piece.symbol;
                    pieceEl.draggable = true;

                    pieceEl.addEventListener('dragstart', (e) => this.handleDragStart(e, r, c));
                    squareEl.appendChild(pieceEl);
                }

                if (this.selectedSquare && this.selectedSquare.row === r && this.selectedSquare.col === c) {
                    squareEl.classList.add('selected');
                }

                if (this.validMoves.some(m => m.row === r && m.col === c)) {
                    squareEl.classList.add('possible-move');
                }

                squareEl.addEventListener('click', () => this.handleSquareClick(r, c));
                squareEl.addEventListener('dragover', (e) => e.preventDefault());
                squareEl.addEventListener('drop', (e) => this.handleDrop(e, r, c));

                this.boardEl.appendChild(squareEl);
            }
        }
    }

    handleSquareClick(r, c) {
        const piece = this.board.getPiece(r, c);

        if (this.selectedSquare) {
            const move = this.validMoves.find(m => m.row === r && m.col === c);
            if (move) {
                this.executeMove(this.selectedSquare, { row: r, col: c });
                return;
            }
        }

        if (piece && piece.color === this.turn) {
            this.selectedSquare = { row: r, col: c };
            this.validMoves = piece.getValidMoves(r, c, this.board.grid);
        } else {
            this.selectedSquare = null;
            this.validMoves = [];
        }
        this.render();
    }

    handleDragStart(e, r, c) {
        const piece = this.board.getPiece(r, c);
        if (piece && piece.color === this.turn) {
            this.selectedSquare = { row: r, col: c };
            this.validMoves = piece.getValidMoves(r, c, this.board.grid);
            e.dataTransfer.setData('text/plain', JSON.stringify({ row: r, col: c }));
            this.render();
        } else {
            e.preventDefault();
        }
    }

    handleDrop(e, r, c) {
        e.preventDefault();
        if (this.selectedSquare) {
            const move = this.validMoves.find(m => m.row === r && m.col === c);
            if (move) {
                this.executeMove(this.selectedSquare, { row: r, col: c });
            }
        }
    }

    executeMove(from, to) {
        const piece = this.board.getPiece(from.row, from.col);
        const captured = this.board.movePiece(from, to);

        if (captured) {
            this.captured[this.turn].push(captured.symbol);
            this.updateCapturedUI();
        }

        const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
        const moveStr = `${piece.symbol} ${files[from.col]}${8 - from.row} -> ${files[to.col]}${8 - to.row}`;
        this.history.push(moveStr);
        this.updateHistoryUI();

        this.turn = this.turn === 'white' ? 'black' : 'white';
        this.selectedSquare = null;
        this.validMoves = [];
        this.render();
    }

    updateCapturedUI() {
        this.capturedWhiteEl.textContent = this.captured.white.join(' ');
        this.capturedBlackEl.textContent = this.captured.black.join(' ');
    }

    updateHistoryUI() {
        this.historyEl.innerHTML = '';
        this.history.forEach(move => {
            const li = document.createElement('li');
            li.textContent = move;
            this.historyEl.appendChild(li);
        });
    }

    restart() {
        this.board = new Board();
        this.turn = 'white';
        this.selectedSquare = null;
        this.validMoves = [];
        this.captured = { white: [], black: [] };
        this.history = [];
        this.updateCapturedUI();
        this.updateHistoryUI();
        this.render();
    }
}