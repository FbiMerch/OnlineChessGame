# ♟️ Online Chess Game (Vanilla JS & OOP)

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow.svg)
![HTML5](https://img.shields.io/badge/HTML5-Markup-orange.svg)
![CSS3](https://img.shields.io/badge/CSS3-Styling-blue.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

An interactive, 2-player browser-based **Chess Game** developed completely with **Vanilla JavaScript (ES6 Modules)**, **HTML5**, and **CSS3**. The project operates strictly client-side without any backend servers.

---

## 📋 Features

- 🎮 **Dynamic Board Generation**: 8x8 chessboard rendered dynamically via JavaScript DOM manipulation.
- ♟️ **Piece Mechanics**: Full legal move validation for Pawns, Rooks, Knights, Bishops, Queens, and Kings.
- 🔄 **Turn Management**: Automatic turn switching between White and Black players with active indicator.
- 🎯 **Visual Highlights**: Selection highlighting and legal move indicator circles on target squares.
- 🖐️ **Drag and Drop API**: Move pieces by dragging them directly or clicking target destination squares.
- 🏆 **Captured Pieces Tracker**: Displays captured enemy pieces for both players dynamically.
- 📜 **Move History Panel**: Logs all executed moves using algebraic notation format.
- 🔄 **Reset System**: One-click game restart button restoring original piece configurations.

---

## 🏗️ Architecture & OOP Design

The application adheres to clean Object-Oriented Programming (OOP) principles and ES6 Modules:

| Module / Class | Layer | Primary Responsibility |
| :--- | :--- | :--- |
| `Piece.java / Piece.js` | **Model** | Defines piece properties (color, type, symbol) and movement vectors per piece type. |
| `Board.js` | **Data Layer** | Maintains the 8x8 grid matrix and handles core board manipulations/captures. |
| `Game.js` | **Controller / UI** | Handles game state, turn switching, DOM rendering, Drag&Drop, and move history. |
| `main.js` | **Entry Point** | Initializes game instance upon DOM load event. |

---

## 🚀 How to Run Locally

Because the project uses **ES6 JavaScript Modules** (`import`/`export`), it should be served via a local HTTP server to prevent CORS issues with local files (`file://`).

### Option 1: Live Server (VS Code Extension)
1. Open the project folder in **VS Code**.
2. Install the **Live Server** extension.
3. Right-click `index.html` and click **Open with Live Server**.

### Option 2: Python HTTP Server
Run in project root terminal:
# Python 3
python -m http.server 8000
Open http://localhost:8000 in browser.
# Option 3: Node.js npx serve
Bash

npx serve .
