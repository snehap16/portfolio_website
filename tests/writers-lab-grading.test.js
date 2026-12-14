const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../writers-lab-data.js"), "utf8");
const { problems, grade } = vm.runInNewContext(`${source}
    ({
        problems: PROBLEMS,
        grade: (problem, answer) => writingVerdict([
            ...problem.checks.map(([label, check]) => [label, check(answer)]),
            ["Average sentence length is 25 words or fewer", avgSentence(25)(answer)]
        ])
    })
`);

test("content checks reject incomplete export and deletion answers", () => {
    for (const [id, answer] of [
        ["cut-fluff", "Select export."],
        ["warning-note", "Warning: Backup is permanent."]
    ]) {
        const problem = problems.find((item) => item.id === id);
        assert.notEqual(grade(problem, answer).id, "accepted", id);
    }
});

test("content checks accept complete answers, including removal wording", () => {
    for (const [id, answer] of [
        ["cut-fluff", "Select a file to export."],
        ["warning-note", "Warning: Removing the project is permanent. Back up your data first."]
    ]) {
        const problem = problems.find((item) => item.id === id);
        assert.equal(grade(problem, answer).id, "accepted", id);
    }
});

test("writing examples still pass their checks", () => {
    for (const problem of problems.filter((item) => item.type === "write")) {
        assert.equal(grade(problem, problem.model).id, "accepted", problem.id);
    }
});
