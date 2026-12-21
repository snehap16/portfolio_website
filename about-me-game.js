(() => {
    const start = document.querySelector("#game-start");
    const target = document.querySelector("#game-target");
    const board = document.querySelector("#game-board");
    const scoreDisplay = document.querySelector("#game-score");
    const timeDisplay = document.querySelector("#game-time");
    const result = document.querySelector("#game-result");
    const fallback = document.querySelector("#game-fallback");
    const duration = 10000;
    let score = 0;
    let deadline = 0;
    let timer = null;

    function moveTarget() {
        const maxX = Math.max(0, board.clientWidth - target.offsetWidth);
        const maxY = Math.max(0, board.clientHeight - target.offsetHeight);
        let x = Math.floor(Math.random() * (maxX + 1));
        let y = Math.floor(Math.random() * (maxY + 1));
        if (`${x}px` === target.style.left && `${y}px` === target.style.top) {
            if (maxX > 0) x = x < maxX / 2 ? maxX : 0;
            else if (maxY > 0) y = y < maxY / 2 ? maxY : 0;
        }
        target.style.left = `${x}px`;
        target.style.top = `${y}px`;
    }

    function finishGame() {
        clearInterval(timer);
        timer = null;
        timeDisplay.textContent = "0";
        result.textContent = `Time’s up! You caught ${score} ${score === 1 ? "spark" : "sparks"}.`;
        start.textContent = "Play again ↗";
        start.hidden = false;
        if (document.activeElement === target) start.focus();
        target.hidden = true;
    }

    function updateClock() {
        const remaining = Math.max(0, deadline - performance.now());
        timeDisplay.textContent = String(Math.ceil(remaining / 1000));
        if (remaining === 0) finishGame();
    }

    start.addEventListener("click", () => {
        if (timer !== null) return;
        score = 0;
        scoreDisplay.textContent = "0";
        timeDisplay.textContent = "10";
        result.textContent = "";
        start.hidden = true;
        target.hidden = false;
        moveTarget();
        target.focus();
        deadline = performance.now() + duration;
        timer = setInterval(updateClock, 100);
    });

    target.addEventListener("click", () => {
        if (timer === null) return;
        if (performance.now() >= deadline) {
            finishGame();
            return;
        }
        score += 1;
        scoreDisplay.textContent = String(score);
        moveTarget();
    });

    window.addEventListener("resize", () => {
        if (timer !== null) moveTarget();
    });

    fallback.hidden = true;
    start.hidden = false;
})();
