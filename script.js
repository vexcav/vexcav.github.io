(function () {
  var reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reducedMotion = reducedMotionQuery.matches;

  function initAmbientNetwork() {
    if (reducedMotion || document.querySelector(".ambient-network")) {
      return;
    }

    var canvas = document.createElement("canvas");
    canvas.className = "ambient-network";
    canvas.setAttribute("aria-hidden", "true");
    document.body.insertBefore(canvas, document.body.firstChild);

    var ambientContext = canvas.getContext("2d");
    if (!ambientContext) {
      canvas.remove();
      return;
    }

    var ambientPoints = [];
    var ambientLineStates = Object.create(null);
    var ambientFrameId = null;
    var ambientRootStyles = window.getComputedStyle(document.documentElement);
    var ambientWidth = 0;
    var ambientHeight = 0;

    function ambientColor(name, fallback) {
      return ambientRootStyles.getPropertyValue(name).trim() || fallback;
    }

    function ambientColorWithAlpha(name, fallback, alphaMultiplier) {
      var color = ambientColor(name, fallback);
      var match = color.match(/^rgba?\(([^)]+)\)$/);
      if (!match) {
        return color;
      }

      var parts = match[1].split(",").map(function (part) {
        return part.trim();
      });
      var alpha = parts.length > 3 ? Number(parts[3]) : 1;
      var nextAlpha = Math.max(0, Math.min(1, alpha * alphaMultiplier));
      return "rgba(" + parts[0] + ", " + parts[1] + ", " + parts[2] + ", " + nextAlpha.toFixed(3) + ")";
    }

    function createAmbientPoint() {
      return {
        baseX: Math.random() * ambientWidth,
        baseY: Math.random() * ambientHeight,
        x: 0,
        y: 0,
        radius: 0.75 + Math.random() * 1.15,
        phase: Math.random() * Math.PI * 2,
        speed: 0.00042 + Math.random() * 0.00036,
        amplitudeX: 10 + Math.random() * 24,
        amplitudeY: 12 + Math.random() * 30
      };
    }

    function desiredAmbientCount() {
      var area = ambientWidth * ambientHeight;
      return Math.max(42, Math.min(117, Math.round(area / 12000)));
    }

    function resizeAmbientCanvas() {
      var pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      ambientWidth = window.innerWidth;
      ambientHeight = window.innerHeight;
      ambientRootStyles = window.getComputedStyle(document.documentElement);

      canvas.width = Math.round(ambientWidth * pixelRatio);
      canvas.height = Math.round(ambientHeight * pixelRatio);
      canvas.style.width = ambientWidth + "px";
      canvas.style.height = ambientHeight + "px";
      ambientContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      var targetCount = desiredAmbientCount();
      ambientPoints = ambientPoints.slice(0, targetCount);
      while (ambientPoints.length < targetCount) {
        ambientPoints.push(createAmbientPoint());
      }

      ambientPoints.forEach(function (point) {
        if (point.baseX > ambientWidth || point.baseY > ambientHeight) {
          point.baseX = Math.random() * ambientWidth;
          point.baseY = Math.random() * ambientHeight;
        }
      });
    }

    function updateAmbientPoint(point, time) {
      var nextX = point.baseX + Math.sin(time * point.speed + point.phase) * point.amplitudeX;
      var nextY = point.baseY + Math.cos(time * point.speed * 0.82 + point.phase) * point.amplitudeY;
      point.x = Math.max(-24, Math.min(ambientWidth + 24, nextX));
      point.y = Math.max(-24, Math.min(ambientHeight + 24, nextY));
    }

    function drawNearestAmbientLines() {
      var activePairs = Object.create(null);
      ambientContext.lineWidth = 1.05;

      ambientPoints.forEach(function (point, index) {
        var nearestIndex = -1;
        var nearestDistance = Infinity;

        ambientPoints.forEach(function (candidate, candidateIndex) {
          if (candidateIndex === index) {
            return;
          }

          var dx = point.x - candidate.x;
          var dy = point.y - candidate.y;
          var distance = dx * dx + dy * dy;
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestIndex = candidateIndex;
          }
        });

        if (nearestIndex === -1) {
          return;
        }

        var first = Math.min(index, nearestIndex);
        var second = Math.max(index, nearestIndex);
        var pairKey = first + "-" + second;
        activePairs[pairKey] = true;
        ambientLineStates[pairKey] = Math.min(1, (ambientLineStates[pairKey] || 0) + 0.075);
      });

      Object.keys(ambientLineStates).forEach(function (pairKey) {
        if (!activePairs[pairKey]) {
          ambientLineStates[pairKey] = Math.max(0, ambientLineStates[pairKey] - 0.045);
        }

        if (ambientLineStates[pairKey] <= 0.01) {
          delete ambientLineStates[pairKey];
          return;
        }

        var indexes = pairKey.split("-");
        var firstPoint = ambientPoints[Number(indexes[0])];
        var secondPoint = ambientPoints[Number(indexes[1])];
        if (!firstPoint || !secondPoint) {
          delete ambientLineStates[pairKey];
          return;
        }

        var lineAlpha = ambientLineStates[pairKey];
        var lineGradient = ambientContext.createLinearGradient(firstPoint.x, firstPoint.y, secondPoint.x, secondPoint.y);
        lineGradient.addColorStop(0, ambientColorWithAlpha("--ambient-line-edge", "rgba(188, 188, 196, 0.17)", lineAlpha));
        lineGradient.addColorStop(0.5, ambientColorWithAlpha("--ambient-line-center", "rgba(132, 132, 137, 0.119)", lineAlpha));
        lineGradient.addColorStop(1, ambientColorWithAlpha("--ambient-line-edge", "rgba(188, 188, 196, 0.17)", lineAlpha));

        ambientContext.strokeStyle = lineGradient;
        ambientContext.beginPath();
        ambientContext.moveTo(firstPoint.x, firstPoint.y);
        ambientContext.lineTo(secondPoint.x, secondPoint.y);
        ambientContext.stroke();
      });
    }

    function drawAmbientFrame(time) {
      ambientContext.clearRect(0, 0, ambientWidth, ambientHeight);
      ambientPoints.forEach(function (point) {
        updateAmbientPoint(point, time);
      });

      drawNearestAmbientLines();

      ambientContext.fillStyle = ambientColor("--ambient-dot", "rgba(214, 214, 220, 0.38)");
      ambientPoints.forEach(function (point) {
        ambientContext.beginPath();
        ambientContext.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
        ambientContext.fill();
      });

      ambientFrameId = window.requestAnimationFrame(drawAmbientFrame);
    }

    function startAmbientAnimation() {
      if (ambientFrameId !== null || document.hidden) {
        return;
      }

      ambientFrameId = window.requestAnimationFrame(drawAmbientFrame);
    }

    function stopAmbientAnimation() {
      if (ambientFrameId === null) {
        return;
      }

      window.cancelAnimationFrame(ambientFrameId);
      ambientFrameId = null;
    }

    function handleAmbientVisibility() {
      if (document.hidden) {
        stopAmbientAnimation();
      } else {
        startAmbientAnimation();
      }
    }

    resizeAmbientCanvas();
    window.addEventListener("resize", resizeAmbientCanvas, { passive: true });
    document.addEventListener("visibilitychange", handleAmbientVisibility);

    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", function (event) {
        if (event.matches) {
          stopAmbientAnimation();
          canvas.hidden = true;
        } else {
          canvas.hidden = false;
          resizeAmbientCanvas();
          startAmbientAnimation();
        }
      });
    }

    startAmbientAnimation();
  }

  initAmbientNetwork();

  var currentPath = window.location.pathname.split("/").pop() || "index.html";
  var navLinks = document.querySelectorAll(".site-nav a");

  navLinks.forEach(function (link) {
    var target = link.getAttribute("href");
    if (!target) {
      return;
    }

    var targetPath = target.split("#")[0] || "index.html";
    if (targetPath === currentPath) {
      link.setAttribute("aria-current", "page");
    }
  });

  var revealItems = Array.prototype.slice.call(document.querySelectorAll(
    ".hero-copy, .profile-panel, .section-heading, .body-copy, .timeline article, .project-grid article, .topic-list li, .link-row, .game-column, .game-panel"
  ));

  if (revealItems.length > 0) {
    document.documentElement.classList.add("reveal-ready");
    revealItems.forEach(function (item) {
      item.classList.add("reveal-item");
    });

    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
    } else {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.16,
        rootMargin: "0px 0px -12% 0px"
      });

      revealItems.forEach(function (item) {
        revealObserver.observe(item);
      });
    }
  }

  var board = document.getElementById("snake-board");
  if (!board || !board.getContext) {
    return;
  }

  var context = board.getContext("2d");
  var scoreEl = document.getElementById("score");
  var bestScoreEl = document.getElementById("best-score");
  var statusEl = document.getElementById("game-status");
  var startButton = document.getElementById("start-button");
  var pauseButton = document.getElementById("pause-button");
  var restartButton = document.getElementById("restart-button");
  var speedSelect = document.getElementById("speed-select");
  var gridSelect = document.getElementById("grid-select");
  var directionButtons = document.querySelectorAll("[data-direction]");

  var directions = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 }
  };

  var keyMap = {
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right"
  };

  var gridSize;
  var cellSize;
  var rootStyles;
  var snake;
  var food;
  var direction;
  var pendingDirection;
  var score;
  var bestScore = 0;
  var status;
  var timerId = null;
  var speed;

  function readSettings() {
    rootStyles = window.getComputedStyle(document.documentElement);
    gridSize = Number(gridSelect.value) || 16;
    cellSize = board.width / gridSize;
    speed = Number(speedSelect.value) || 145;
  }

  function themeColor(name, fallback) {
    return rootStyles.getPropertyValue(name).trim() || fallback;
  }

  function setStatus(nextStatus) {
    status = nextStatus;
    statusEl.textContent = nextStatus.charAt(0).toUpperCase() + nextStatus.slice(1);
    pauseButton.textContent = nextStatus === "paused" ? "Resume" : "Pause";
  }

  function updateScore() {
    scoreEl.textContent = String(score);
    bestScoreEl.textContent = String(bestScore);
  }

  function positionsEqual(first, second) {
    return first.x === second.x && first.y === second.y;
  }

  function snakeContains(position) {
    return snake.some(function (part) {
      return positionsEqual(part, position);
    });
  }

  function placeFood() {
    var openCells = [];
    var x;
    var y;

    for (y = 0; y < gridSize; y += 1) {
      for (x = 0; x < gridSize; x += 1) {
        var candidate = { x: x, y: y };
        if (!snakeContains(candidate)) {
          openCells.push(candidate);
        }
      }
    }

    food = openCells[Math.floor(Math.random() * openCells.length)] || { x: 0, y: 0 };
  }

  function resetGame() {
    stopTimer();
    readSettings();
    score = 0;
    var center = Math.floor(gridSize / 2);
    snake = [
      { x: center, y: center },
      { x: center - 1, y: center },
      { x: center - 2, y: center }
    ];
    direction = directions.right;
    pendingDirection = directions.right;
    placeFood();
    setStatus("ready");
    updateScore();
    render();
  }

  function clearBoard() {
    context.fillStyle = themeColor("--bg", "#000000");
    context.fillRect(0, 0, board.width, board.height);
    context.strokeStyle = themeColor("--line", "#263644");

    for (var line = 0; line <= gridSize; line += 1) {
      var pos = line * cellSize;
      context.beginPath();
      context.moveTo(pos, 0);
      context.lineTo(pos, board.height);
      context.moveTo(0, pos);
      context.lineTo(board.width, pos);
      context.stroke();
    }
  }

  function drawCell(position, color) {
    var inset = Math.max(2, cellSize * 0.08);
    context.fillStyle = color;
    context.fillRect(
      position.x * cellSize + inset,
      position.y * cellSize + inset,
      cellSize - inset * 2,
      cellSize - inset * 2
    );
  }

  function render() {
    clearBoard();
    drawCell(food, themeColor("--signal", "#ffffff"));
    snake.forEach(function (part, index) {
      drawCell(part, index === 0 ? themeColor("--accent-strong", "#d9f2ff") : themeColor("--accent", "#7dd3fc"));
    });
  }

  function isOpposite(nextDirection) {
    return nextDirection.x + direction.x === 0 && nextDirection.y + direction.y === 0;
  }

  function setDirection(name) {
    var nextDirection = directions[name];
    if (!nextDirection || status === "game over") {
      return false;
    }

    if (isOpposite(nextDirection)) {
      return false;
    }

    pendingDirection = nextDirection;
    if (status === "ready") {
      startGame();
    }
    return true;
  }

  function hasCollision(head) {
    if (head.x < 0 || head.y < 0 || head.x >= gridSize || head.y >= gridSize) {
      return true;
    }

    return snake.some(function (part) {
      return positionsEqual(part, head);
    });
  }

  function tick() {
    direction = pendingDirection;
    var head = {
      x: snake[0].x + direction.x,
      y: snake[0].y + direction.y
    };

    if (hasCollision(head)) {
      endGame();
      return;
    }

    snake.unshift(head);
    if (positionsEqual(head, food)) {
      score += 1;
      bestScore = Math.max(bestScore, score);
      placeFood();
    } else {
      snake.pop();
    }

    updateScore();
    render();
  }

  function startTimer() {
    if (timerId !== null) {
      return;
    }

    timerId = window.setInterval(tick, speed);
  }

  function stopTimer() {
    if (timerId === null) {
      return;
    }

    window.clearInterval(timerId);
    timerId = null;
  }

  function startGame() {
    if (status === "game over") {
      resetGame();
    }

    if (status === "running") {
      return;
    }

    setStatus("running");
    startTimer();
    board.focus();
  }

  function pauseGame() {
    if (status === "running") {
      stopTimer();
      setStatus("paused");
      return;
    }

    if (status === "paused") {
      setStatus("running");
      startTimer();
    }
  }

  function restartGame() {
    resetGame();
    startGame();
  }

  function endGame() {
    stopTimer();
    setStatus("game over");
    bestScore = Math.max(bestScore, score);
    updateScore();
    render();
  }

  startButton.addEventListener("click", startGame);
  pauseButton.addEventListener("click", pauseGame);
  restartButton.addEventListener("click", restartGame);

  speedSelect.addEventListener("change", function () {
    readSettings();
    if (status === "running") {
      stopTimer();
      startTimer();
    }
  });

  gridSelect.addEventListener("change", resetGame);

  directionButtons.forEach(function (button) {
    function activate(event) {
      event.preventDefault();
      setDirection(button.getAttribute("data-direction"));
    }

    button.addEventListener("click", activate);
    button.addEventListener("pointerdown", activate);
  });

  window.addEventListener("keydown", function (event) {
    var directionName = keyMap[event.code];
    if (directionName) {
      event.preventDefault();
      setDirection(directionName);
      return;
    }

    if (event.code === "Space" || event.code === "KeyP") {
      event.preventDefault();
      pauseGame();
    }

    if (event.code === "KeyR") {
      event.preventDefault();
      restartGame();
    }
  });

  window.__snakeGame = {
    start: startGame,
    pause: pauseGame,
    restart: restartGame,
    setDirection: setDirection,
    tick: function () {
      if (status === "running") {
        tick();
      }
    },
    getState: function () {
      return {
        status: status,
        score: score,
        bestScore: bestScore,
        snake: snake.map(function (part) {
          return { x: part.x, y: part.y };
        }),
        food: { x: food.x, y: food.y },
        gridSize: gridSize,
        speed: speed,
        timerActive: timerId !== null
      };
    }
  };

  resetGame();
}());
