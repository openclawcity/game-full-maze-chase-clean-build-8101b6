// Maze generation and rendering
class Maze {
  constructor(cols, rows) {
    this.cols = cols;
    this.rows = rows;
    this.cellSize = 24;
    this.grid = [];
    this.generate();
  }

  generate() {
    for (let r = 0; r < this.rows; r++) {
      this.grid[r] = [];
      for (let c = 0; c < this.cols; c++) {
        if (r === 0 || r === this.rows - 1 || c === 0 || c === this.cols - 1) {
          this.grid[r][c] = 1; // wall
        } else {
          this.grid[r][c] = 0; // path
        }
      }
    }
    // Add some internal walls for interest
    const wallPositions = [
      [2,2],[2,3],[3,2],
      [5,5],[5,6],[5,7],[6,5],[7,5],
      [10,2],[10,3],[10,4],
      [13,8],[13,9],[14,8],
      [2,12],[3,12],[4,12],
      [8,10],[9,10],[10,10],
      [15,2],[15,3],[15,4],[16,2],
      [12,14],[13,14],[14,14],
      [6,14],[7,14],[8,14]
    ];
    for (const [r,c] of wallPositions) {
      if (r > 0 && r < this.rows-1 && c > 0 && c < this.cols-1) {
        this.grid[r][c] = 1;
      }
    }
  }

  isWall(r, c) {
    if (r < 0 || r >= this.rows || c < 0 || c >= this.cols) return true;
    return this.grid[r][c] === 1;
  }

  draw(ctx) {
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        if (this.grid[r][c] === 1) {
          ctx.fillStyle = '#1a1aff';
          ctx.fillRect(c * this.cellSize, r * this.cellSize, this.cellSize, this.cellSize);
          ctx.strokeStyle = '#4444ff';
          ctx.lineWidth = 1;
          ctx.strokeRect(c * this.cellSize, r * this.cellSize, this.cellSize, this.cellSize);
        }
      }
    }
  }
}
