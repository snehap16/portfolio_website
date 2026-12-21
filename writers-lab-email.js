(function (root) {
    const disposableDomains = new Set([
        "10minutemail.com",
        "dispostable.com",
        "getnada.com",
        "guerrillamail.com",
        "mailinator.com",
        "tempmail.com",
        "temp-mail.org",
        "trashmail.com",
        "yopmail.com"
    ]);

    function inspect(email) {
        if (typeof email !== "string" || email.length > 254 || email !== email.trim()) {
            return { valid: false, temporary: false, domain: "" };
        }
        const separator = email.lastIndexOf("@");
        if (separator < 1 || separator !== email.indexOf("@")) {
            return { valid: false, temporary: false, domain: "" };
        }

        const local = email.slice(0, separator);
        const rawDomain = email.slice(separator + 1);
        if (local.length > 64 || local.startsWith(".") || local.endsWith(".") || local.includes("..") ||
            !/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local) || !/^[a-zA-Z0-9.-]+$/.test(rawDomain)) {
            return { valid: false, temporary: false, domain: "" };
        }

        let domain;
        try {
            domain = new URL(`http://${rawDomain}`).hostname.toLowerCase();
        } catch {
            return { valid: false, temporary: false, domain: "" };
        }
        const labels = domain.split(".");
        if (!domain || domain.length > 253 || labels.length < 2 ||
            labels.some((label) => !/^(?!-)[a-z0-9-]{1,63}(?<!-)$/.test(label))) {
            return { valid: false, temporary: false, domain: "" };
        }

        const temporary = [...disposableDomains].some((blocked) => domain === blocked || domain.endsWith(`.${blocked}`));
        return { valid: true, temporary, domain };
    }

    async function domainCanReceiveMail(domain, signal) {
        async function lookup(type) {
            const url = new URL("https://cloudflare-dns.com/dns-query");
            url.searchParams.set("name", domain);
            url.searchParams.set("type", type);
            const response = await fetch(url, {
                headers: { Accept: "application/dns-json" },
                signal
            });
            if (!response.ok) throw new Error("The email domain check is unavailable. Please try again.");
            const result = await response.json();
            if (result.Status === 3) return null;
            if (result.Status !== 0 || result.TC) {
                throw new Error("The email domain check is unavailable. Please try again.");
            }
            return Array.isArray(result.Answer) ? result.Answer : [];
        }

        const mx = await lookup("MX");
        if (mx === null) return false;
        const records = mx.filter((record) => record.type === 15);
        if (records.length) {
            return records.some((record) => typeof record.data === "string" && !/^\s*\d+\s+\.\s*$/.test(record.data));
        }
        const [ipv4, ipv6] = await Promise.all([lookup("A"), lookup("AAAA")]);
        return Boolean(ipv4?.some((record) => record.type === 1) || ipv6?.some((record) => record.type === 28));
    }

    root.WriterLabEmail = Object.freeze({ inspect, domainCanReceiveMail });
})(window);
