(() => {
    const personalShelf = document.querySelector("#personal-books");
    const suggestedShelf = document.querySelector("#suggested-books");
    const fallback = document.querySelector("#library-fallback");

    for (const book of libraryBooks) {
        const item = document.createElement("li");
        item.className = "book";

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
})();
