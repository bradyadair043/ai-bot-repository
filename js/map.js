(function () {
  'use strict';

  var TERRAIN_TYPES = {
    SAND: {
      id: 'sand',
      name: 'Sand / Plains',
      passable: true
    },
    RIVER: {
      id: 'river',
      name: 'Euphrates River',
      passable: false
    },
    WALL: {
      id: 'wall',
      name: 'Mud-brick Ramparts',
      passable: false
    },
    OASIS: {
      id: 'oasis',
      name: 'Oasis',
      passable: true
    },
    REED_MARSH: {
      id: 'marsh',
      name: 'Reed Marsh',
      passable: true
    }
  };

  var COLS = 10;
  var ROWS = 8;

  // 10x8 Kish-inspired layout demonstrating all 5 terrain types
  // S = Sand, R = River, W = Wall, O = Oasis, M = Reed Marsh
  var DEFAULT_MAP = [
    ['W', 'W', 'W', 'W', 'W', 'S', 'S', 'S', 'S', 'S'],
    ['W', 'O', 'S', 'S', 'W', 'S', 'M', 'R', 'M', 'S'],
    ['W', 'S', 'S', 'S', 'W', 'S', 'R', 'R', 'S', 'S'],
    ['S', 'S', 'S', 'S', 'S', 'S', 'R', 'M', 'S', 'W'],
    ['S', 'S', 'M', 'R', 'R', 'R', 'R', 'S', 'S', 'W'],
    ['S', 'M', 'M', 'R', 'S', 'S', 'S', 'S', 'O', 'W'],
    ['W', 'S', 'S', 'R', 'M', 'S', 'S', 'S', 'S', 'W'],
    ['W', 'W', 'S', 'R', 'R', 'S', 'W', 'W', 'W', 'W']
  ];

  function GameMap() {
    this.cols = COLS;
    this.rows = ROWS;
    this.grid = [];
    this.init();
  }

  GameMap.prototype.init = function () {
    this.grid = [];
    for (var r = 0; r < this.rows; r++) {
      var row = [];
      for (var c = 0; c < this.cols; c++) {
        var code = DEFAULT_MAP[r] ? DEFAULT_MAP[r][c] : 'S';
        var terrain = TERRAIN_TYPES.SAND;
        if (code === 'R') terrain = TERRAIN_TYPES.RIVER;
        else if (code === 'W') terrain = TERRAIN_TYPES.WALL;
        else if (code === 'O') terrain = TERRAIN_TYPES.OASIS;
        else if (code === 'M') terrain = TERRAIN_TYPES.REED_MARSH;
        row.push(terrain);
      }
      this.grid.push(row);
    }
  };

  GameMap.prototype.getTile = function (col, row) {
    if (col < 0 || col >= this.cols || row < 0 || row >= this.rows) {
      return null;
    }
    return this.grid[row][col];
  };

  GameMap.prototype.drawSand = function (ctx, x, y, size) {
    ctx.fillStyle = '#d4a373';
    ctx.fillRect(x, y, size, size);

    // Subtle dune contours
    ctx.strokeStyle = '#c8965f';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + size * 0.15, y + size * 0.35);
    ctx.quadraticCurveTo(x + size * 0.5, y + size * 0.2, x + size * 0.85, y + size * 0.4);
    ctx.moveTo(x + size * 0.1, y + size * 0.7);
    ctx.quadraticCurveTo(x + size * 0.55, y + size * 0.85, x + size * 0.9, y + size * 0.65);
    ctx.stroke();

    // Subtle grain stippling
    ctx.fillStyle = '#be8c55';
    ctx.fillRect(x + size * 0.25, y + size * 0.55, 1.5, 1.5);
    ctx.fillRect(x + size * 0.7, y + size * 0.25, 1.5, 1.5);
    ctx.fillRect(x + size * 0.4, y + size * 0.8, 1.5, 1.5);
  };

  GameMap.prototype.drawRiver = function (ctx, x, y, size, animTime) {
    ctx.fillStyle = '#2b6cb0';
    ctx.fillRect(x, y, size, size);

    var phase = (animTime || 0) * 0.003;
    var shift = Math.sin(phase + (x + y) * 0.02) * (size * 0.08);

    ctx.strokeStyle = '#63b3ed';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';

    // Wave ripples
    for (var i = 0; i < 2; i++) {
      var waveY = y + size * (0.35 + i * 0.35);
      ctx.beginPath();
      ctx.moveTo(x + size * 0.15 + shift, waveY);
      ctx.quadraticCurveTo(
        x + size * 0.35 + shift, waveY - size * 0.08,
        x + size * 0.55 + shift, waveY
      );
      ctx.quadraticCurveTo(
        x + size * 0.75 + shift, waveY + size * 0.08,
        x + size * 0.9 + shift, waveY
      );
      ctx.stroke();
    }
  };

  GameMap.prototype.drawWall = function (ctx, x, y, size) {
    ctx.fillStyle = '#8c5e34';
    ctx.fillRect(x, y, size, size);

    var rows = 4;
    var rowHeight = size / rows;
    ctx.strokeStyle = '#5a3517';
    ctx.lineWidth = 1.5;

    for (var i = 1; i < rows; i++) {
      var lineY = y + i * rowHeight;
      ctx.beginPath();
      ctx.moveTo(x, lineY);
      ctx.lineTo(x + size, lineY);
      ctx.stroke();
    }

    for (var r = 0; r < rows; r++) {
      var brickY = y + r * rowHeight;
      var offset = (r % 2 === 0) ? 0 : 0.5;
      for (var c = 0; c <= 2; c++) {
        var brickX = x + ((c + offset) * (size / 2));
        if (brickX > x && brickX < x + size) {
          ctx.beginPath();
          ctx.moveTo(brickX, brickY);
          ctx.lineTo(brickX, brickY + rowHeight);
          ctx.stroke();
        }
      }
    }

    // Shadowing on edges
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(x, y, size, 2);
    ctx.fillRect(x, y, 2, size);
  };

  GameMap.prototype.drawOasis = function (ctx, x, y, size) {
    // Lush palm-green background
    ctx.fillStyle = '#4a7c59';
    ctx.fillRect(x, y, size, size);

    // Deep water pool center
    var cx = x + size * 0.5;
    var cy = y + size * 0.5;
    var radiusX = size * 0.32;
    var radiusY = size * 0.26;

    ctx.fillStyle = '#1f536b';
    ctx.beginPath();
    ctx.ellipse(cx, cy, radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#52b788';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Palm fronds
    ctx.strokeStyle = '#2d6a4f';
    ctx.lineWidth = 2;
    var frondAngles = [0.2, 0.8, 1.4, 2.0, 2.6, 3.2];
    for (var i = 0; i < frondAngles.length; i++) {
      var angle = frondAngles[i] * Math.PI;
      var fx = cx + Math.cos(angle) * (size * 0.42);
      var fy = cy + Math.sin(angle) * (size * 0.42);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * radiusX, cy + Math.sin(angle) * radiusY);
      ctx.lineTo(fx, fy);
      ctx.stroke();
    }
  };

  GameMap.prototype.drawMarsh = function (ctx, x, y, size) {
    // Muted swampy green/khaki
    ctx.fillStyle = '#7f9172';
    ctx.fillRect(x, y, size, size);

    // Muddy patches
    ctx.fillStyle = '#606c38';
    ctx.beginPath();
    ctx.ellipse(x + size * 0.35, y + size * 0.65, size * 0.25, size * 0.15, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Vertical reed tufts
    ctx.strokeStyle = '#344e41';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';

    var reedBases = [
      { bx: x + size * 0.25, by: y + size * 0.85 },
      { bx: x + size * 0.55, by: y + size * 0.8 },
      { bx: x + size * 0.75, by: y + size * 0.75 }
    ];

    for (var r = 0; r < reedBases.length; r++) {
      var b = reedBases[r];
      // left reed stalk
      ctx.beginPath();
      ctx.moveTo(b.bx, b.by);
      ctx.quadraticCurveTo(b.bx - size * 0.05, b.by - size * 0.25, b.bx - size * 0.08, b.by - size * 0.45);
      ctx.stroke();

      // middle reed stalk
      ctx.beginPath();
      ctx.moveTo(b.bx, b.by);
      ctx.lineTo(b.bx, b.by - size * 0.5);
      ctx.stroke();

      // right reed stalk
      ctx.beginPath();
      ctx.moveTo(b.bx, b.by);
      ctx.quadraticCurveTo(b.bx + size * 0.05, b.by - size * 0.25, b.bx + size * 0.08, b.by - size * 0.45);
      ctx.stroke();
    }
  };

  GameMap.prototype.drawTile = function (ctx, col, row, x, y, size, animTime) {
    var terrain = this.getTile(col, row);
    if (!terrain) return;

    switch (terrain.id) {
      case 'sand':
        this.drawSand(ctx, x, y, size);
        break;
      case 'river':
        this.drawRiver(ctx, x, y, size, animTime);
        break;
      case 'wall':
        this.drawWall(ctx, x, y, size);
        break;
      case 'oasis':
        this.drawOasis(ctx, x, y, size);
        break;
      case 'marsh':
        this.drawMarsh(ctx, x, y, size);
        break;
      default:
        this.drawSand(ctx, x, y, size);
    }

    // Grid lines / tile borders
    ctx.strokeStyle = 'rgba(20, 15, 10, 0.4)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1);
  };

  GameMap.prototype.render = function (ctx, tileSize, animTime) {
    for (var r = 0; r < this.rows; r++) {
      for (var c = 0; c < this.cols; c++) {
        var x = c * tileSize;
        var y = r * tileSize;
        this.drawTile(ctx, c, r, x, y, tileSize, animTime);
      }
    }
  };

  window.GameMap = GameMap;
  window.TERRAIN_TYPES = TERRAIN_TYPES;
})();
