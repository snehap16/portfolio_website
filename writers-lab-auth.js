(function (root) {
    const learnerKey = "wl-learner";
    let dialog;
    let form;
    let resolveDialog;
    let activeDialogPromise;
    let pendingCheck;
    let originalEmail = "";
    let originalPreference;

    function savedLearner() {
        try {
            const value = JSON.parse(localStorage.getItem(learnerKey));
            const address = root.WriterLabEmail.inspect(value?.email);
            if (value?.emailChecked === true && typeof value.name === "string" && value.name.trim() &&
                address.valid && !address.temporary) return value;
        } catch (error) {
            console.error("Writer’s Lab learner details could not be read.", error);
        }
        return null;
    }

    function close(result) {
        if (pendingCheck) {
            const controller = pendingCheck;
            pendingCheck = null;
            controller.abort();
        }
        if (dialog.open) dialog.close();
        if (resolveDialog) {
            const resolve = resolveDialog;
            resolveDialog = null;
            activeDialogPromise = null;
            resolve(result);
        }
    }

    function buildDialog() {
        dialog = document.createElement("dialog");
        dialog.className = "wl-auth-dialog";
        dialog.setAttribute("aria-labelledby", "wl-auth-title");
        dialog.innerHTML = `
            <form id="wl-auth-form">
                <span class="wl-auth-eyebrow">THANK YOU FOR CHOOSING WRITER’S LAB</span>
                <h2 id="wl-auth-title">Before you start</h2>
                <p class="wl-auth-intro">I’m glad you’re here! Please share your name and a genuine email address so I can understand who’s using Writer’s Lab and how it’s helping.</p>
                <div class="wl-auth-fields">
                <label for="wl-auth-name">Name</label>
                <input type="text" id="wl-auth-name" required maxlength="100" autocomplete="name" placeholder="Your name">
                <label for="wl-auth-email">Email address</label>
                <input type="email" id="wl-auth-email" required maxlength="254" autocomplete="email" placeholder="you@example.com">
                </div>
                <div class="wl-auth-trap" aria-hidden="true">
                    <label for="wl-auth-website">Leave this field empty</label>
                    <input type="text" id="wl-auth-website" tabindex="-1" autocomplete="off">
                </div>
                <label class="wl-auth-consent" for="wl-auth-updates">
                    <input type="checkbox" id="wl-auth-updates">
                    <span><strong>Would you like occasional updates or a newsletter?</strong><small>Optional. I promise not to spam you.</small></span>
                </label>
                <p class="wl-auth-privacy">I receive your name, email and practice activity, including your scores; your answers stay in your browser. I don’t sell your information or share it for third-party advertising. I’ll only send updates if you opt in, and you can change your mind by <a href="mailto:pingme@snehapandey.com">emailing me</a>.</p>
                <p class="wl-auth-privacy">Your updates preference is sent to me when you start a practice block or update your details. Read the <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a> and <a href="terms.html" target="_blank" rel="noopener">Terms of Use</a>.</p>
                <p class="wl-auth-privacy">After finishing a block, please <a href="writers-lab.html#feedback" target="_blank" rel="noopener">share your feedback</a>. It helps me make Writer’s Lab better.</p>
                <p class="wl-auth-status" id="wl-auth-status" role="status" aria-live="polite"></p>
                <div class="wl-auth-actions">
                    <button class="wl-auth-primary" id="wl-auth-submit" type="submit">Explore exercises <span aria-hidden="true">↗</span></button>
                    <button id="wl-auth-cancel" type="button">Cancel</button>
                </div>
            </form>`;
        document.body.append(dialog);
        form = dialog.querySelector("#wl-auth-form");
        form.addEventListener("submit", submit);
        form.querySelector("#wl-auth-email").addEventListener("input", () => {
            if (originalEmail && form.querySelector("#wl-auth-email").value.trim() !== originalEmail) {
                if (form.querySelector("#wl-auth-updates").checked) {
                    form.querySelector("#wl-auth-updates").checked = false;
                    dialog.querySelector("#wl-auth-status").textContent = "Your email changed. Please select updates again if you’d like them.";
                }
                originalEmail = "";
            }
        });
        dialog.querySelector("#wl-auth-cancel").addEventListener("click", () => close(null));
        dialog.addEventListener("cancel", (event) => {
            event.preventDefault();
            close(null);
        });
    }

    async function submit(event) {
        event.preventDefault();
        if (pendingCheck || !form.reportValidity()) return;
        const status = dialog.querySelector("#wl-auth-status");
        const name = form.querySelector("#wl-auth-name").value.trim();
        const email = form.querySelector("#wl-auth-email").value.trim();
        const address = root.WriterLabEmail.inspect(email);
        if (!name || !address.valid || address.temporary || form.querySelector("#wl-auth-website").value.trim()) {
            status.textContent = address.temporary
                ? "Temporary email addresses aren’t supported. Use an inbox you can access."
                : "Enter a valid name and email address.";
            return;
        }
        const controller = new AbortController();
        pendingCheck = controller;
        const timeout = setTimeout(() => controller.abort(), 10000);
        const button = form.querySelector("#wl-auth-submit");
        button.disabled = true;
        status.textContent = "Checking the email domain…";
        try {
            const canReceive = await root.WriterLabEmail.domainCanReceiveMail(address.domain, controller.signal);
            if (pendingCheck !== controller) return;
            if (controller.signal.aborted) throw new Error("The email domain check timed out.");
            if (!canReceive) {
                status.textContent = "This email domain can’t receive mail. Check the address and try again.";
                return;
            }
            if (form.querySelector("#wl-auth-name").value.trim() !== name ||
                form.querySelector("#wl-auth-email").value.trim() !== email) {
                status.textContent = "Your details changed. Please continue again.";
                return;
            }
            const updatesOptIn = form.querySelector("#wl-auth-updates").checked;
            const learner = {
                name,
                email,
                emailChecked: true,
                updatesOptIn,
                updatesChoiceAt: originalPreference?.email === email && originalPreference.updatesOptIn === updatesOptIn &&
                    typeof originalPreference.updatesChoiceAt === "string"
                    ? originalPreference.updatesChoiceAt : new Date().toISOString()
            };
            try {
                localStorage.setItem(learnerKey, JSON.stringify(learner));
            } catch (error) {
                console.error("Writer’s Lab learner details could not be saved.", error);
                status.textContent = "Your details could not be saved in this browser. Please check your browser settings.";
                return;
            }
            close(learner);
        } catch (error) {
            if (pendingCheck !== controller || !dialog.open) return;
            console.error("Writer’s Lab email domain check failed.", error);
            status.textContent = "The email domain check is unavailable. Please try again.";
        } finally {
            clearTimeout(timeout);
            if (pendingCheck === controller) {
                pendingCheck = null;
                button.disabled = false;
            }
        }
    }

    function open(options = {}) {
        if (!dialog) buildDialog();
        if (dialog.open) return activeDialogPromise;
        form.reset();
        form.querySelector("#wl-auth-name").value = options.name || "";
        form.querySelector("#wl-auth-email").value = options.email || "";
        originalEmail = options.email || "";
        originalPreference = options;
        form.querySelector("#wl-auth-updates").checked = options.updatesOptIn === true;
        form.querySelector("#wl-auth-submit").disabled = false;
        dialog.querySelector("#wl-auth-status").textContent = "";
        dialog.showModal();
        form.querySelector(options.name ? "#wl-auth-email" : "#wl-auth-name").focus();
        activeDialogPromise = new Promise((resolve) => { resolveDialog = resolve; });
        return activeDialogPromise;
    }

    root.WriterLabAuth = Object.freeze({ getSavedLearner: savedLearner, open });
})(window);
