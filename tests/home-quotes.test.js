const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadQuotes(reducedMotion = false) {
    const elements = Object.fromEntries(
        ["#quote-next", "#quote-toggle", "#quote-controls", "#quote-text", "#quote-announcement"].map((id) => [id, {
            hidden: true,
            textContent: "",
            addEventListener(event, handler) { this[event] = handler; }
        }])
    );
    let interval = null;
    const math = Object.create(Math);
    math.random = () => 0;
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../home-quotes.js"), "utf8"), {
        document: { querySelector: (selector) => elements[selector] },
        Math: math,
        window: {
            matchMedia: () => ({ matches: reducedMotion }),
            setInterval(handler) { interval = handler; return 1; },
            clearInterval() { interval = null; }
        }
    });
    return { elements, tick: () => interval?.(), running: () => interval !== null };
}

test("quotes rotate without repetition and can be paused or advanced", () => {
    const { elements, tick, running } = loadQuotes();
    const button = elements["#quote-next"];
    const toggle = elements["#quote-toggle"];
    const result = elements["#quote-text"];
    const shown = new Set();
    assert.equal(elements["#quote-controls"].hidden, false);
    assert.equal(running(), true);

    for (let i = 0; i < 100; i += 1) {
        assert.ok(result.textContent);
        assert.equal(shown.has(result.textContent), false);
        shown.add(result.textContent);
        if (i < 99) tick();
    }
    const last = result.textContent;
    button.click();
    assert.notEqual(result.textContent, last);
    assert.ok(shown.has(result.textContent));
    assert.equal(elements["#quote-announcement"].textContent, result.textContent);
    toggle.click();
    assert.equal(running(), false);
    toggle.click();
    assert.equal(running(), true);
});

test("reduced motion starts with quote rotation paused", () => {
    const { elements, running } = loadQuotes(true);
    assert.equal(running(), false);
    assert.equal(elements["#quote-toggle"].textContent, "Start rotation");
    elements["#quote-toggle"].click();
    assert.equal(running(), true);
});
