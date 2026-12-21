(() => {
    const personalShelf = document.querySelector("#personal-books");
    const suggestedShelf = document.querySelector("#suggested-books");
    const fallback = document.querySelector("#library-fallback");
    const bookcase = document.querySelector("#library-bookcase");
    const doors = document.querySelector("#bookcase-doors");
    const doorToggle = document.querySelector("#library-door-toggle");
    const rightDoorToggle = document.querySelector("#library-door-toggle-right");
    const doorAction = document.querySelector("#library-door-action");

    let personalIndex = 0;
    let suggestedIndex = 0;

    for (const book of libraryBooks) {
        const item = document.createElement("li");
        item.className = "book";
        const order = book.group === "personal" ? personalIndex++ : suggestedIndex++;
        if (item.style && typeof item.style.setProperty === "function") {
            item.style.setProperty("--book-index", String(Math.min(order, 18)));
        }

        const link = document.createElement("a");
        link.className = "book-link";
        const params = new URLSearchParams({ i: "stripbooks", k: `${book.title} ${book.author}` });
        link.href = `https://www.amazon.in/s?${params}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", `Search Amazon India for ${book.title} by ${book.author}`);

        const cover = document.createElement("div");
        cover.className = "book-cover";
        const image = document.createElement("img");
        image.alt = `Cover of ${book.title}`;
        image.loading = "lazy";
        const unavailable = document.createElement("span");
        unavailable.className = "cover-unavailable";
        unavailable.textContent = "Cover unavailable";
        unavailable.hidden = true;
        image.addEventListener("error", () => {
            image.hidden = true;
            unavailable.hidden = false;
        });
        if (book.cover) {
            image.src = `https://covers.openlibrary.org/b/id/${book.cover}-M.jpg?default=false`;
        } else {
            image.hidden = true;
            unavailable.hidden = false;
        }
        cover.append(image, unavailable);

        const details = document.createElement("div");
        details.className = "book-details";
        const title = document.createElement("h3");
        title.textContent = book.title;
        const author = document.createElement("p");
        author.textContent = book.author;
        details.append(title, author);
        link.append(cover, details);
        item.append(link);
        (book.group === "personal" ? personalShelf : suggestedShelf).append(item);
    }

    fallback.hidden = true;

    if (bookcase && doors && doorToggle && rightDoorToggle && doorAction) {
        let interacted = false;
        const knobs = [doorToggle, rightDoorToggle];
        const setBookcaseOpen = (isOpen) => {
            bookcase.classList.toggle("is-open", isOpen);
            bookcase.classList.toggle("is-closed", !isOpen);
            personalShelf.inert = !isOpen;
            if (isOpen) doorAction.hidden = false;
            if (isOpen && knobs.includes(document.activeElement)) doorAction.focus();
            for (const knob of knobs) {
                knob.disabled = isOpen;
                knob.setAttribute("aria-expanded", String(isOpen));
            }
            doors.setAttribute("aria-hidden", String(isOpen));
            if (!isOpen && document.activeElement === doorAction) doorToggle.focus();
            doorAction.hidden = !isOpen;
            doorAction.setAttribute("aria-expanded", String(isOpen));
        };

        const toggleBookcase = () => {
            interacted = true;
            setBookcaseOpen(!bookcase.classList.contains("is-open"));
        };
        for (const button of [...knobs, doorAction]) button.addEventListener("click", toggleBookcase);
        setBookcaseOpen(false);

        if (typeof requestAnimationFrame === "function" && typeof setTimeout === "function") {
            requestAnimationFrame(() => {
                setTimeout(() => {
                    if (!interacted) setBookcaseOpen(true);
                }, 160);
            });
        } else {
            setBookcaseOpen(true);
        }
    }
})();
