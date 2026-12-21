const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadGame() {
    let now = 0;
    let nextTimer = 0;
    const timers = new Map();
    const elements = Object.fromEntries(
        ["start", "target", "board", "score", "time", "result", "fallback"].map((name) => [name, {
            hidden: false,
            textContent: "",
            style: {},
            addEventListener(event, handler) { this[event] = handler; },
            focus() { document.activeElement = this; }
        }])
    );
    const document = {
        activeElement: null,
        querySelector: (selector) => elements[selector.replace("#game-", "")]
    };
    elements.board.clientWidth = 300;
    elements.board.clientHeight = 250;
    elements.target.offsetWidth = 56;
    elements.target.offsetHeight = 56;
    const window = { addEventListener(event, handler) { this[event] = handler; } };
    const math = Object.create(Math);
    math.random = () => 0.999;

    vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../about-me-game.js"), "utf8"), {
        document, window, Math: math,
        performance: { now: () => now },
        setInterval(handler) { const id = ++nextTimer; timers.set(id, handler); return id; },
        clearInterval(id) { timers.delete(id); }
    });

    return {
        elements, document, window,
        advance(ms) { now += ms; for (const handler of timers.values()) handler(); },
        elapse(ms) { now += ms; }
    };
}

test("the game counts catches, ends on time, and can restart", () => {
    const { elements, document, advance } = loadGame();
    assert.equal(elements.start.hidden, false);
    assert.equal(elements.fallback.hidden, true);

    elements.start.click();
    assert.equal(elements.start.hidden, true);
    assert.equal(document.activeElement, elements.target);
    const previousPosition = elements.target.style.left;
    elements.target.click();
    assert.notEqual(elements.target.style.left, previousPosition);
    elements.target.click();
    assert.equal(elements.score.textContent, "2");
    advance(9001);
    assert.equal(elements.time.textContent, "1");
    advance(999);
    assert.equal(elements.time.textContent, "0");
    assert.match(elements.result.textContent, /2 sparks/);
    assert.equal(elements.target.hidden, true);
    assert.equal(document.activeElement, elements.start);

    elements.start.click();
    assert.equal(elements.score.textContent, "0");
    assert.equal(elements.time.textContent, "10");
    assert.equal(elements.result.textContent, "");
});

test("late catches do not score and the target remains within a resized board", () => {
    const { elements, window, elapse } = loadGame();
    elements.start.click();
    elements.board.clientWidth = 150;
    elements.board.clientHeight = 140;
    window.resize();
    assert.ok(parseInt(elements.target.style.left, 10) <= 94);
    assert.ok(parseInt(elements.target.style.top, 10) <= 84);

    elapse(10000);
    elements.target.click();
    assert.equal(elements.score.textContent, "0");
    assert.match(elements.result.textContent, /0 sparks/);
    assert.equal(elements.target.hidden, true);
});
