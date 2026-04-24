new Vue({
  el: '#app',
  data: {
    puzzles: [
      {
        id: 'puzzle-1',
        title: 'Tango Starter',
        gridWidth: 5,
        gridHeight: 5,
        pieces: [
          { id: 'lead-a', name: 'Lead A', role: 'Lead', type: 'lead', orientation: 'N', position: null },
          { id: 'follow-b', name: 'Follow B', role: 'Follow', type: 'follow', orientation: 'E', position: null },
          { id: 'lead-c', name: 'Lead C', role: 'Lead', type: 'lead', orientation: 'S', position: null },
          { id: 'follow-d', name: 'Follow D', role: 'Follow', type: 'follow', orientation: 'W', position: null }
        ],
        clues: [
          {
            text: 'Lead A must be adjacent to Follow B.',
            check: function (cells, pieces) {
              const leadA = pieces.find(p => p.id === 'lead-a');
              const followB = pieces.find(p => p.id === 'follow-b');
              if (!leadA.position || !followB.position) return false;
              const [ax, ay] = leadA.position;
              const [bx, by] = followB.position;
              const manhattan = Math.abs(ax - bx) + Math.abs(ay - by);
              return manhattan === 1;
            }
          },
          {
            text: 'Lead C and Follow D must share the same row.',
            check: function (cells, pieces) {
              const leadC = pieces.find(p => p.id === 'lead-c');
              const followD = pieces.find(p => p.id === 'follow-d');
              return leadC.position && followD.position && leadC.position[1] === followD.position[1];
            }
          },
          {
            text: 'Follow B cannot occupy row 1.',
            check: function (cells, pieces) {
              const followB = pieces.find(p => p.id === 'follow-b');
              return followB.position && followB.position[1] !== 1;
            }
          }
        ]
      }
    ],
    currentPuzzle: null,
    selectedPiece: null,
    solved: false,
    validationNotes: []
  },
  created() {
    this.loadPuzzle('puzzle-1');
  },
  computed: {
    gridStyle() {
      return {
        gridTemplateColumns: `repeat(${this.currentPuzzle.gridWidth}, minmax(50px, 1fr))`
      };
    },
    statusMessage() {
      if (this.solved) {
        return 'All clues satisfied — puzzle solved!';
      }
      if (this.validationNotes.length > 0) {
        return this.validationNotes.join(' ');
      }
      return 'Select a piece from the inventory and place it on the floor.';
    }
  },
  methods: {
    loadPuzzle(puzzleId) {
      const puzzle = this.puzzles.find(p => p.id === puzzleId);
      if (!puzzle) return;
      const cells = [];
      let index = 0;
      for (let row = 1; row <= puzzle.gridHeight; row += 1) {
        for (let col = 1; col <= puzzle.gridWidth; col += 1) {
          const symbol = (row + col) % 2 === 0 ? '☀︎' : '☾';
          cells.push({ index: index++, coord: `${col},${row}`, x: col, y: row, symbol, piece: null });
        }
      }
      this.currentPuzzle = { ...puzzle, cells };
      this.selectedPiece = null;
      this.solved = false;
      this.validationNotes = [];
      this.currentPuzzle.pieces.forEach(piece => {
        piece.position = null;
      });
    },
    selectPiece(piece) {
      this.selectedPiece = piece;
    },
    getCell(x, y) {
      return this.currentPuzzle.cells.find(cell => cell.x === x && cell.y === y);
    },
    handleCellClick(cell) {
      if (!this.selectedPiece) {
        if (cell.piece) {
          this.selectedPiece = cell.piece;
        }
        return;
      }
      this.placePieceAt(cell.x, cell.y);
    },
    placePieceAt(x, y) {
      const targetCell = this.getCell(x, y);
      if (!this.selectedPiece || !targetCell) return;
      const existingPiece = targetCell.piece;
      if (existingPiece && existingPiece.id === this.selectedPiece.id) {
        return;
      }
      // Remove from previous cell
      const previousCell = this.currentPuzzle.cells.find(c => c.piece && c.piece.id === this.selectedPiece.id);
      if (previousCell) {
        previousCell.piece = null;
      }
      // If the target cell already has another piece, swap them out
      if (existingPiece) {
        existingPiece.position = null;
      }
      targetCell.piece = this.selectedPiece;
      this.selectedPiece.position = [x, y];
      this.selectedPiece = null;
      this.solved = false;
      this.validationNotes = [];
    },
    resetPuzzle() {
      this.loadPuzzle(this.currentPuzzle.id);
    },
    validateSolution() {
      const pieces = this.currentPuzzle.pieces;
      const missing = pieces.filter(piece => !piece.position);
      const notes = [];
      if (missing.length > 0) {
        notes.push(`Place all pieces before validating. ${missing.length} remaining.`);
      }
      const clueResults = this.currentPuzzle.clues.map(clue => ({ clue, valid: clue.check(this.currentPuzzle.cells, pieces) }));
      const invalidClues = clueResults.filter(result => !result.valid);
      if (invalidClues.length === 0 && missing.length === 0) {
        this.solved = true;
        this.validationNotes = [];
      } else {
        this.solved = false;
        if (invalidClues.length > 0) {
          notes.push(`${invalidClues.length} clue${invalidClues.length === 1 ? '' : 's'} not satisfied.`);
        }
        this.validationNotes = notes;
      }
    },
    cellClass(cell) {
      const classes = [];
      if (this.selectedPiece && this.selectedPiece.position && this.selectedPiece.position[0] === cell.x && this.selectedPiece.position[1] === cell.y) {
        classes.push('selected');
      }
      return classes;
    },
    clueClass(clue) {
      const valid = clue.check(this.currentPuzzle.cells, this.currentPuzzle.pieces);
      return valid ? 'valid' : 'invalid';
    }
  }
});
