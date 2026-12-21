const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadEmailValidator(fetch) {
    const window = {};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../writers-lab-email.js"), "utf8"), {
        window,
        URL,
        fetch
    });
    return window.WriterLabEmail;
}

test("mail domain checks handle MX, null MX, and address-record fallback", async () => {
        const records = {
            "mail.test:MX": { Status: 0, Answer: [{ type: 15, data: "10 mx.mail.test." }] },
            "no-mail.test:MX": { Status: 0, Answer: [{ type: 15, data: "0 ." }] },
            "missing.test:MX": { Status: 3 },
            "fallback.test:MX": { Status: 0 },
            "fallback.test:A": { Status: 0, Answer: [{ type: 1, data: "192.0.2.1" }] },
            "fallback.test:AAAA": { Status: 0 },
            "empty.test:MX": { Status: 0 },
            "empty.test:A": { Status: 0 },
            "empty.test:AAAA": { Status: 0 },
            "error.test:MX": { Status: 2 }
        };
        const validator = loadEmailValidator(async (url) => {
            const key = `${url.searchParams.get("name")}:${url.searchParams.get("type")}`;
            assert.ok(records[key], `Unexpected DNS query: ${key}`);
            return { ok: true, json: async () => records[key] };
        });
        assert.equal(await validator.domainCanReceiveMail("mail.test"), true);
        assert.equal(await validator.domainCanReceiveMail("no-mail.test"), false);
        assert.equal(await validator.domainCanReceiveMail("missing.test"), false);
        assert.equal(await validator.domainCanReceiveMail("fallback.test"), true);
        assert.equal(await validator.domainCanReceiveMail("empty.test"), false);
        await assert.rejects(validator.domainCanReceiveMail("error.test"), /unavailable/);
});

test("email inspection rejects malformed and temporary addresses", () => {
    const validator = loadEmailValidator();
    assert.equal(validator.inspect("not-an-email").valid, false);
    assert.equal(validator.inspect("reader..test@example.org").valid, false);
    assert.equal(validator.inspect("reader@sub.mailinator.com").temporary, true);
    const valid = validator.inspect("reader@example.org");
    assert.equal(valid.valid, true);
    assert.equal(valid.temporary, false);
    assert.equal(valid.domain, "example.org");
});

