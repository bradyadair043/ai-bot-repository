(function () {
  'use strict';

  var canvas = document.getElementById('gameCanvas');
  var ctx = canvas.getContext('2d');
  var canvasWrapper = document.getElementById('canvas-wrapper');
  var tileInfoEl = document.getElementById('tile-info');

  var map = new window.GameMap();

  var selectedTile = { col: 0, row: 0 };
  var hoveredTile = null;

  var displayWidth = 0;
  var displayHeight = 0;
  var tileSize = 0;

  function updateHUD() {
    if (!tileInfoEl) return;
    var target = selectedTile || hoveredTile;
    if (!target) {
      tileInfoEl.textContent = 'Tap or hover on a tile to inspect';
      return;
    }
    var terrain = map.getTile(target.col, target.row);
    if (terrain) {
      tileInfoEl.textContent = 'Terrain: ' + terrain.name + ' (X: ' + target.col + ', Y: ' + target.row + ')';
    }
  }

  function resizeCanvas() {
    var dpr = window.devicePixelRatio || 1;
    var wrapperWidth = canvasWrapper.clientWidth || window.innerWidth;
    var wrapperHeight = canvasWrapper.clientHeight || window.innerHeight;

    var mapAspect = map.cols / map.rows; // 10 / 8 = 1.25
    var containerAspect = wrapperWidth / wrapperHeight;

    if (containerAspect > mapAspect) {
      displayHeight = wrapperHeight;
      displayWidth = wrapperHeight * mapAspect;
    } else {
      displayWidth = wrapperWidth;
      displayHeight = wrapperWidth / mapAspect;
    }

    // Round display size to clean pixels
    displayWidth = Math.floor(displayWidth);
    displayHeight = Math.floor(displayHeight);

    canvas.style.width = displayWidth + 'px';
    canvas.style.height = displayHeight + 'px';

    canvas.width = Math.floor(displayWidth * dpr);
    canvas.height = Math.floor(displayHeight * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    tileSize = displayWidth / map.cols;
  }

  function getTileCoordinatesFromEvent(e) {
    var rect = canvas.getBoundingClientRect();
    var clientX, clientY;

    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if (e.changedTouches && e.changedTouches.length > 0) {
      clientX = e.changedTouches[0].clientX;
      clientY = e.changedTouches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    var x = clientX - rect.left;
    var y = clientY - rect.top;

    var col = Math.floor(x / tileSize);
    var row = Math.floor(y / tileSize);

    if (col >= 0 && col < map.cols && row >= 0 && row < map.rows) {
      return { col: col, row: row };
    }
    return null;
  }

  function handlePointerDown(e) {
    var tile = getTileCoordinatesFromEvent(e);
    if (tile) {
      selectedTile = tile;
      hoveredTile = tile;
      updateHUD();
    }
  }

  function handlePointerMove(e) {
    var tile = getTileCoordinatesFromEvent(e);
    if (tile) {
      hoveredTile = tile;
    } else {
      hoveredTile = null;
    }
  }

  function handlePointerLeave() {
    hoveredTile = null;
  }

  function drawHighlights(animTime) {
    if (!tileSize) return;

    // Draw hover highlight if different from selected
    if (hoveredTile && (!selectedTile || hoveredTile.col !== selectedTile.col || hoveredTile.row !== selectedTile.row)) {
      var hx = hoveredTile.col * tileSize;
      var hy = hoveredTile.row * tileSize;
      ctx.strokeStyle = 'rgba(255, 235, 150, 0.55)';
      ctx.lineWidth = 2;
      ctx.strokeRect(hx + 1.5, hy + 1.5, tileSize - 3, tileSize - 3);
    }

    // Draw selected tile highlight
    if (selectedTile) {
      var sx = selectedTile.col * tileSize;
      var sy = selectedTile.row * tileSize;

      var pulse = 0.5 + 0.5 * Math.sin((animTime || 0) * 0.005);
      var glowAlpha = 0.6 + pulse * 0.4;

      ctx.save();
      ctx.shadowColor = '#ffe066';
      ctx.shadowBlur = 8 + pulse * 6;
      ctx.strokeStyle = 'rgba(255, 224, 102, ' + glowAlpha + ')';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx + 2, sy + 2, tileSize - 4, tileSize - 4);
      ctx.restore();
    }
  }

  function render(time) {
    ctx.clearRect(0, 0, displayWidth, displayHeight);

    map.render(ctx, tileSize, time);
    drawHighlights(time);

    requestAnimationFrame(render);
  }

  function init() {
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('orientationchange', resizeCanvas);

    canvas.addEventListener('mousedown', handlePointerDown);
    canvas.addEventListener('mousemove', handlePointerMove);
    canvas.addEventListener('mouseleave', handlePointerLeave);

    canvas.addEventListener('touchstart', function (e) {
      handlePointerDown(e);
      e.preventDefault();
    }, { passive: false });

    canvas.addEventListener('touchmove', function (e) {
      handlePointerMove(e);
      e.preventDefault();
    }, { passive: false });

    resizeCanvas();
    updateHUD();
    requestAnimationFrame(render);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
