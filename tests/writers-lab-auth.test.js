const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function createDialog() {
    const fields = Object.fromEntries([
        "#wl-auth-name", "#wl-auth-email", "#wl-auth-website", "#wl-auth-updates",
        "#wl-auth-submit", "#wl-auth-status", "#wl-auth-cancel"
    ].map((id) => [id, {
        value: "", checked: false, disabled: false, textContent: "",
        addEventListener(event, handler) { this[event] = handler; }, focus() {}
    }]));
    const handlers = {};
    const form = {
        querySelector: (selector) => fields[selector],
        addEventListener: (event, handler) => { handlers[event] = handler; },
        reportValidity: () => true,
        reset: () => {
            for (const field of Object.values(fields)) {
                field.value = "";
                field.checked = false;
            }
        }
    };
    const dialog = {
        open: false,
        setAttribute() {},
        addEventListener() {},
        querySelector: (selector) => selector === "#wl-auth-form" ? form : fields[selector],
        showModal() { this.open = true; },
        close() { this.open = false; }
    };
    return { fields, handlers, dialog };
}

test("updates consent is optional, saved, and restored for editing", async () => {
    const { fields, handlers, dialog } = createDialog();
    const data = new Map();
    const window = {
        WriterLabEmail: {
            inspect: () => ({ valid: true, temporary: false, domain: "example.org" }),
            domainCanReceiveMail: async () => true
        }
    };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../writers-lab-auth.js"), "utf8"), {
        window,
        document: { createElement: () => dialog, body: { append() {} } },
        localStorage: {
            getItem: (key) => data.get(key) || null,
            setItem: (key, value) => data.set(key, value)
        },
        AbortController, setTimeout, clearTimeout, console
    });

    let result = window.WriterLabAuth.open();
    assert.equal(fields["#wl-auth-updates"].checked, false);
    fields["#wl-auth-name"].value = "Reader";
    fields["#wl-auth-email"].value = "reader@example.org";
    fields["#wl-auth-updates"].checked = true;
    await handlers.submit({ preventDefault() {} });
    const optedIn = await result;
    assert.equal(optedIn.updatesOptIn, true);
    assert.equal(window.WriterLabAuth.getSavedLearner().updatesOptIn, true);
    assert.ok(optedIn.updatesChoiceAt);

    result = window.WriterLabAuth.open(optedIn);
    assert.equal(fields["#wl-auth-updates"].checked, true);
    fields["#wl-auth-email"].value = "different@example.org";
    fields["#wl-auth-email"].input();
    assert.equal(fields["#wl-auth-updates"].checked, false);
    await handlers.submit({ preventDefault() {} });
    assert.equal((await result).updatesOptIn, false);
    assert.equal(window.WriterLabAuth.getSavedLearner().updatesOptIn, false);
});
