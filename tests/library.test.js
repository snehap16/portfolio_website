const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function node() {
    return {
        children: [],
        hidden: false,
        attributes: {},
        append(...children) { this.children.push(...children); },
        addEventListener(event, handler) { this[event] = handler; },
        setAttribute(name, value) { this.attributes[name] = value; }
    };
}

function loadLibrary() {
    const elements = Object.fromEntries(
        ["#personal-books", "#suggested-books", "#library-fallback"].map((id) => [id, node()])
    );
    const context = vm.createContext({
        document: {
            querySelector: (selector) => elements[selector],
            createElement: node
        },
        URLSearchParams
    });
    for (const file of ["library-books.js", "library.js"]) {
        vm.runInContext(fs.readFileSync(path.join(__dirname, "..", file), "utf8"), context);
    }
    return elements;
}

test("read and to-be-read shelves reflect the requested titles", () => {
    const elements = loadLibrary();
    const personal = elements["#personal-books"].children;
    const suggestions = elements["#suggested-books"].children;
    assert.equal(elements["#library-fallback"].hidden, true);

    const titles = (books) => books.map((book) => book.children[0].children[1].children[0].textContent);
    const readTitles = titles(personal);
    const toReadTitles = titles(suggestions);
    for (const title of [
        "The Vegetarian", "The Kite Runner", "The Alchemist", "Murder on the Orient Express",
        "And Then There Were None", "The Housemaid", "Little Women", "The Namesake",
        "The Metamorphosis", "Samsara: Enter the Valley of the Gods", "A Thousand Splendid Suns"
    ]) {
        assert.ok(readTitles.includes(title), `${title} should be on the read shelf`);
        assert.ok(!toReadTitles.includes(title), `${title} should not be on the to-be-read shelf`);
    }
    for (const title of ["Sanditon", "The Watsons", "Love and Freindship", "Lady Susan"]) {
        assert.ok(toReadTitles.includes(title), `${title} should be on the to-be-read shelf`);
        assert.ok(!readTitles.includes(title), `${title} should not be on the read shelf`);
    }
});

test("all 48 Goodreads read books appear once on the read shelf", () => {
    const elements = loadLibrary();
    const readTitles = elements["#personal-books"].children.map(
        (book) => book.children[0].children[1].children[0].textContent
    );
    const toReadTitles = elements["#suggested-books"].children.map(
        (book) => book.children[0].children[1].children[0].textContent
    );
    const goodreadsTitles = [
        "Monkey Business: 7 Laws of the Jungle for Becoming the Best of the Bunch",
        "Acts of God", "The Three-Body Problem", "Blindness", "Nothing Like the Movies",
        "Reminders of Him", "Icon", "180 Seconds", "Three of Hearts",
        "The Vulture Is a Patient Bird", "Regretting You", "Lolita",
        "Samsara: Enter the Valley of the Gods", "Better than the Movies", "The Day of the Jackal",
        "On Cloud Nine", "Our Scorching Summer", "Water Under the Bridge",
        "The Devil Wears Scrubs", "Never Lie", "Bloodline", "If Tomorrow Comes",
        "Sidney Sheldon's Angel of the Dark", "Kill Joy", "As Good As Dead",
        "A Good Girl's Guide to Murder", "Good Girl, Bad Blood", "The Housemaid Is Watching",
        "The Housemaid's Secret", "That Kiss in the Rain", "All Yours, Stranger",
        "Forget Me Not, Stranger", "Marry Me, Stranger", "Origin", "Inferno",
        "Digital Fortress", "The Da Vinci Code", "Angels & Demons", "The Housemaid",
        "The Kite Runner", "Harry Potter and the Chamber of Secrets", "Northanger Abbey",
        "The Odyssey", "Sense and Sensibility", "Romeo and Juliet", "To Kill a Mockingbird",
        "The Great Gatsby", "Kidnapped the Wrong Sister"
    ];
    assert.equal(goodreadsTitles.length, 48);
    for (const title of goodreadsTitles) {
        assert.equal(readTitles.filter((readTitle) => readTitle === title).length, 1, title);
        assert.ok(!toReadTitles.includes(title), `${title} should not be on the to-be-read shelf`);
    }
});

test("requested titles and author collections appear once on the read shelf", () => {
    const books = loadLibrary()["#personal-books"].children.map((item) => {
        const [title, author] = item.children[0].children[1].children;
        return { title: title.textContent, author: author.textContent };
    });
    const expected = {
        "Yuval Noah Harari": ["Sapiens"],
        "Joseph Murphy": ["The Power of Your Subconscious Mind"],
        "Cecelia Ahern": ["P.S. I Love You"],
        "William Shakespeare": ["Julius Caesar", "A Midsummer Night's Dream"],
        "Ana Huang": ["Twisted Love"],
        "Katy Brent": ["How to Kill Men and Get Away With It"],
        "Ravinder Singh": [
            "I Too Had a Love Story", "Can Love Happen Twice?", "Like It Happened Yesterday",
            "Your Dreams Are Mine Now", "Tell Me a Story", "Will You Still Love Me?"
        ],
        "Sudeep Nagarkar": [
            "It Started with a Friend Request", "Sorry, You're Not My Type",
            "You're the Password to My Life", "You're Trending in My Dreams",
            "She Swiped Right into My Heart"
        ],
        "Durjoy Datta": [
            "Of Course I Love You...! Till I Find Someone Better...", "Now That You're Rich... Let's Fall in Love",
            "She Broke Up, I Didn't!", "Ohh Yes I am Single...!", "You Were My Crush",
            "If It's Not Forever, It's Not Love", "Till the Last Breath", "Someone Like You",
            "Hold My Hand", "When Only Love Remains", "The World's Best Boyfriend",
            "Our Impossible Love", "The Girl of My Dreams", "The Boy Who Loved",
            "The Boy with a Broken Heart", "The Perfect Us", "Wish I Could Tell You",
            "Pocketful O' Stories", "A Touch of Eternity", "When I Am with You",
            "World's Best Girlfriend", "The English Teacher", "While We Wait", "All Our Tomorrows"
        ],
        "Chetan Bhagat": [
            "Five Point Someone", "One Night @ the Call Center", "The 3 Mistakes of My Life",
            "2 States", "Revolution 2020", "What Young India Wants", "Half Girlfriend",
            "Making India Awesome", "One Indian Girl", "The Girl in Room 105"
        ]
    };
    for (const [author, titles] of Object.entries(expected)) {
        for (const title of titles) {
            assert.equal(books.filter((book) => book.title === title && book.author === author).length, 1, title);
        }
    }
    for (const title of ["This Love That Feels Right", "Few Things Left Unsaid"]) {
        assert.ok(!books.some((book) => book.title === title), `${title} was not selected`);
    }
});

test("recently requested books are on the read shelf without duplicates", () => {
    const elements = loadLibrary();
    const getBooks = (shelf) => shelf.children.map((item) => {
        const [title, author] = item.children[0].children[1].children;
        return { title: title.textContent, author: author.textContent };
    });
    const read = getBooks(elements["#personal-books"]);
    const toRead = getBooks(elements["#suggested-books"]);
    const expected = [
        ["The Girls Before", "Kate Alice Marshall"],
        ["All the Other Mothers Hate Me", "Sarah Harman"],
        ["The White Tiger", "Aravind Adiga"],
        ["The Look of Love", "Bella Andre"],
        ["Shakuni: Master of the Game", "Ashutosh Nadkar"],
        ["Half Girlfriend", "Chetan Bhagat"],
        ["Where Rainbows End", "Cecelia Ahern"],
        ["Tharki: Indori Ishq", "Kunal Marathe"],
        ["All Rights Reserved for You", "Sudeep Nagarkar"],
        ["The Girl of My Dreams", "Durjoy Datta"],
        ["The Boy Who Loved", "Durjoy Datta"],
        ["Our Impossible Love", "Durjoy Datta"],
        ["If It's Not Forever, It's Not Love", "Durjoy Datta"],
        ["Good Material", "Dolly Alderton"],
        ["The Summer of Broken Rules", "K. L. Walther"]
    ];
    for (const [title, author] of expected) {
        assert.equal(read.filter((book) => book.title === title && book.author === author).length, 1, title);
        assert.ok(!toRead.some((book) => book.title === title && book.author === author), title);
    }
});

test("the requested books are added and removed from the library", () => {
    const elements = loadLibrary();
    const books = (shelf) => shelf.children.map((item) => {
        const [title, author] = item.children[0].children[1].children;
        return { title: title.textContent, author: author.textContent };
    });
    const read = books(elements["#personal-books"]);
    const toRead = books(elements["#suggested-books"]);
    for (const [title, author] of [
        ["Why We Sleep", "Matthew Walker"],
        ["The Richest Man in Babylon", "George S. Clason"],
        ["The Monk Who Sold His Ferrari", "Robin Sharma"]
    ]) {
        assert.equal(read.filter((book) => book.title === title && book.author === author).length, 1, title);
        assert.ok(!toRead.some((book) => book.title === title && book.author === author), title);
    }
    for (const title of [
        "One Arranged Murder", "400 Days", "11 Rules for Life",
        "12 Years: My Messed-up Love Story", "India Positive"
    ]) {
        assert.ok(![...read, ...toRead].some((book) => book.title === title && book.author === "Chetan Bhagat"), title);
    }
});

test("the entire book links to an accessible Amazon search", () => {
    const first = loadLibrary()["#personal-books"].children[0];
    const link = first.children[0];
    const details = link.children[1].children;
    assert.equal(details[0].textContent, "Angels & Demons");
    assert.equal(details.length, 2);
    const amazon = new URL(link.href);
    assert.equal(amazon.hostname, "www.amazon.in");
    assert.equal(amazon.searchParams.get("k"), "Angels & Demons Dan Brown");
    assert.match(link.attributes["aria-label"], /Amazon India.*Angels & Demons.*Dan Brown/);
});

test("an unavailable cover displays a clickable fallback", () => {
    const elements = loadLibrary();
    const link = elements["#personal-books"].children[0].children[0];
    const [image, unavailable] = link.children[0].children;
    assert.equal(unavailable.hidden, true);
    image.error();
    assert.equal(image.hidden, true);
    assert.equal(link.hidden, false);
    assert.equal(unavailable.hidden, false);
    assert.equal(unavailable.textContent, "Cover unavailable");
    assert.equal(new URL(link.href).hostname, "www.amazon.in");
});

test("a book without a catalog cover shows the fallback without a broken image request", () => {
    const books = loadLibrary()["#personal-books"].children;
    const item = books.find((book) => book.children[0].children[1].children[0].textContent === "Three of Hearts");
    const link = item.children[0];
    const [image, unavailable] = link.children[0].children;
    assert.equal(image.src, undefined);
    assert.equal(image.hidden, true);
    assert.equal(unavailable.hidden, false);
    assert.equal(new URL(link.href).searchParams.get("k"), "Three of Hearts Sudha Nair");
});

test("library bookcase doors open and toggle cleanly", () => {
    const elements = Object.fromEntries(
        ["#personal-books", "#suggested-books", "#library-fallback", "#library-bookcase", "#bookcase-doors", "#library-door-toggle", "#library-door-toggle-right", "#library-door-action"]
            .map((id) => {
                const el = node();
                el.classes = new Set(id === "#library-bookcase" ? ["bookcase", "is-closed"] : []);
                el.classList = {
                    toggle(cls, force) {
                        if (force === undefined) {
                            if (el.classes.has(cls)) { el.classes.delete(cls); return false; }
                            el.classes.add(cls); return true;
                        }
                        if (force) el.classes.add(cls); else el.classes.delete(cls);
                        return force;
                    },
                    contains: (cls) => el.classes.has(cls)
                };
                return [id, el];
            })
    );
    const context = vm.createContext({
        document: {
            querySelector: (selector) => elements[selector],
            createElement: node
        },
        URLSearchParams
    });
    for (const file of ["library-books.js", "library.js"]) {
        vm.runInContext(fs.readFileSync(path.join(__dirname, "..", file), "utf8"), context);
    }
    const bookcase = elements["#library-bookcase"];
    const toggle = elements["#library-door-toggle"];
    const rightToggle = elements["#library-door-toggle-right"];
    const action = elements["#library-door-action"];
    assert.equal(bookcase.classList.contains("is-open"), true);
    assert.equal(action.attributes["aria-expanded"], "true");
    assert.equal(action.hidden, false);
    assert.equal(toggle.disabled, true);
    assert.equal(rightToggle.disabled, true);
    assert.equal(elements["#bookcase-doors"].attributes["aria-hidden"], "true");
    assert.equal(elements["#personal-books"].inert, false);

    action.click();
    assert.equal(bookcase.classList.contains("is-closed"), true);
    assert.equal(bookcase.classList.contains("is-open"), false);
    assert.equal(action.attributes["aria-expanded"], "false");
    assert.equal(action.hidden, true);
    assert.equal(toggle.disabled, false);
    assert.equal(rightToggle.disabled, false);
    assert.equal(elements["#bookcase-doors"].attributes["aria-hidden"], "false");
    assert.equal(elements["#personal-books"].inert, true);

    rightToggle.click();
    assert.equal(bookcase.classList.contains("is-open"), true);
    assert.equal(elements["#personal-books"].inert, false);
    action.click();
    toggle.click();
    assert.equal(bookcase.classList.contains("is-open"), true);
});
