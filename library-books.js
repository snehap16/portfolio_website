const libraryBooks = [
    {
        "title": "Angels & Demons",
        "author": "Dan Brown",
        "group": "personal",
        "cover": 11408459,
        "work": "/works/OL76833W"
    },
    {
        "title": "The Fault in Our Stars",
        "author": "John Green",
        "group": "personal",
        "cover": 7418786,
        "work": "/works/OL16444438W"
    },
    {
        "title": "The Three-Body Problem",
        "author": "Cixin Liu",
        "group": "personal",
        "cover": 15282926,
        "work": "/works/OL46515196W"
    },
    {
        "title": "Circe",
        "author": "Madeline Miller",
        "group": "personal",
        "cover": 8739376,
        "work": "/works/OL18012166W"
    },
    {
        "title": "The Song of Achilles",
        "author": "Madeline Miller",
        "group": "personal",
        "cover": 7098465,
        "work": "/works/OL16509148W"
    },
    {
        "title": "Butter",
        "author": "Asako Yuzuki",
        "group": "personal",
        "cover": 14448178,
        "work": "/works/OL19718434W"
    },
    {
        "title": "Pride and Prejudice",
        "author": "Jane Austen",
        "group": "personal",
        "cover": 14348537,
        "work": "/works/OL66554W"
    },
    {
        "title": "Sense and Sensibility",
        "author": "Jane Austen",
        "group": "personal",
        "cover": 9278292,
        "work": "/works/OL66562W"
    },
    {
        "title": "Emma",
        "author": "Jane Austen",
        "group": "personal",
        "cover": 9278312,
        "work": "/works/OL66513W"
    },
    {
        "title": "Persuasion",
        "author": "Jane Austen",
        "group": "personal",
        "cover": 12824691,
        "work": "/works/OL66544W"
    },
    {
        "title": "Mansfield Park",
        "author": "Jane Austen",
        "group": "personal",
        "cover": 14618737,
        "work": "/works/OL66530W"
    },
    {
        "title": "Northanger Abbey",
        "author": "Jane Austen",
        "group": "personal",
        "cover": 12567961,
        "work": "/works/OL66534W"
    },
    {
        "title": "Lady Susan",
        "author": "Jane Austen",
        "group": "suggestion",
        "cover": 12641526,
        "work": "/works/OL66614W"
    },
    {
        "title": "Sanditon",
        "author": "Jane Austen",
        "group": "suggestion",
        "cover": 14620845,
        "work": "/works/OL66575W"
    },
    {
        "title": "The Watsons",
        "author": "Jane Austen",
        "group": "suggestion",
        "cover": 9279171,
        "work": "/works/OL66613W"
    },
    {
        "title": "Love and Freindship",
        "author": "Jane Austen",
        "group": "suggestion",
        "cover": 12641527,
        "work": "/works/OL15079937W"
    },
    {
        "title": "The Metamorphosis",
        "author": "Franz Kafka",
        "group": "personal",
        "cover": 12820198,
        "work": "/works/OL498556W"
    },
    {
        "title": "Samsara: Enter the Valley of the Gods",
        "author": "Saksham Garg",
        "group": "personal",
        "cover": 15152518,
        "work": "/works/OL42480030W"
    },
    {
        "title": "Monkey Business: 7 Laws of the Jungle for Becoming the Best of the Bunch",
        "author": "Sandy Wight",
        "group": "personal",
        "cover": 8060077,
        "work": "/works/OL17782365W"
    },
    {
        "title": "Acts of God",
        "author": "Kanan Gill",
        "group": "personal",
        "cover": 14860780,
        "work": "/works/OL42431187W"
    },
    {
        "title": "Blindness",
        "author": "José Saramago",
        "group": "personal",
        "cover": 15515924,
        "work": "/works/OL33699894W"
    },
    {
        "title": "Nothing Like the Movies",
        "author": "Lynn Painter",
        "group": "personal",
        "cover": 15150672,
        "work": "/works/OL37887772W"
    },
    {
        "title": "Reminders of Him",
        "author": "Colleen Hoover",
        "group": "personal",
        "cover": 12504366,
        "work": "/works/OL26758111W"
    },
    {
        "title": "Icon",
        "author": "Frederick Forsyth",
        "group": "personal",
        "cover": 366241,
        "work": "/works/OL8348541W"
    },
    {
        "title": "180 Seconds",
        "author": "Jessica Park",
        "group": "personal",
        "cover": 8873373,
        "work": "/works/OL20220974W"
    },
    {
        "title": "Three of Hearts",
        "author": "Sudha Nair",
        "group": "personal",
        "cover": null,
        "work": null
    },
    {
        "title": "The Vulture Is a Patient Bird",
        "author": "James Hadley Chase",
        "group": "personal",
        "cover": 11026924,
        "work": "/works/OL2838739W"
    },
    {
        "title": "Regretting You",
        "author": "Colleen Hoover",
        "group": "personal",
        "cover": 8581190,
        "work": "/works/OL36090166W"
    },
    {
        "title": "Lolita",
        "author": "Vladimir Nabokov",
        "group": "personal",
        "cover": 12984540,
        "work": "/works/OL627084W"
    },
    {
        "title": "Better than the Movies",
        "author": "Lynn Painter",
        "group": "personal",
        "cover": 11182600,
        "work": "/works/OL24542623W"
    },
    {
        "title": "The Day of the Jackal",
        "author": "Frederick Forsyth",
        "group": "personal",
        "cover": 77394,
        "work": "/works/OL7923819W"
    },
    {
        "title": "On Cloud Nine",
        "author": "Kels Stone",
        "group": "personal",
        "cover": null,
        "work": "/works/OL31167241W"
    },
    {
        "title": "Our Scorching Summer",
        "author": "Kels Stone",
        "group": "personal",
        "cover": null,
        "work": "/works/OL28937216W"
    },
    {
        "title": "Water Under the Bridge",
        "author": "Kels Stone",
        "group": "personal",
        "cover": null,
        "work": "/works/OL28433170W"
    },
    {
        "title": "The Devil Wears Scrubs",
        "author": "Freida McFadden",
        "group": "personal",
        "cover": 15125034,
        "work": "/works/OL39955845W"
    },
    {
        "title": "Never Lie",
        "author": "Freida McFadden",
        "group": "personal",
        "cover": 13198561,
        "work": "/works/OL34224558W"
    },
    {
        "title": "Bloodline",
        "author": "Sidney Sheldon",
        "group": "personal",
        "cover": 6476922,
        "work": "/works/OL1881636W"
    },
    {
        "title": "If Tomorrow Comes",
        "author": "Sidney Sheldon",
        "group": "personal",
        "cover": 6515527,
        "work": "/works/OL10640705W"
    },
    {
        "title": "Sidney Sheldon's Angel of the Dark",
        "author": "Tilly Bagshawe",
        "group": "personal",
        "cover": 8084516,
        "work": "/works/OL17800526W"
    },
    {
        "title": "Kill Joy",
        "author": "Holly Jackson",
        "group": "personal",
        "cover": 13248377,
        "work": "/works/OL26514267W"
    },
    {
        "title": "As Good As Dead",
        "author": "Holly Jackson",
        "group": "personal",
        "cover": 10716589,
        "work": "/works/OL24236112W"
    },
    {
        "title": "A Good Girl's Guide to Murder",
        "author": "Holly Jackson",
        "group": "personal",
        "cover": 13156188,
        "work": "/works/OL20646061W"
    },
    {
        "title": "Good Girl, Bad Blood",
        "author": "Holly Jackson",
        "group": "personal",
        "cover": 11466695,
        "work": "/works/OL21084352W"
    },
    {
        "title": "The Housemaid Is Watching",
        "author": "Freida McFadden",
        "group": "personal",
        "cover": 14633291,
        "work": "/works/OL37576476W"
    },
    {
        "title": "The Housemaid's Secret",
        "author": "Freida McFadden",
        "group": "personal",
        "cover": 13439869,
        "work": "/works/OL34113490W"
    },
    {
        "title": "That Kiss in the Rain",
        "author": "Novoneel Chakraborty",
        "group": "personal",
        "cover": null,
        "work": "/works/OL37531249W"
    },
    {
        "title": "All Yours, Stranger",
        "author": "Novoneel Chakraborty",
        "group": "personal",
        "cover": 11384134,
        "work": "/works/OL24680264W"
    },
    {
        "title": "Forget Me Not, Stranger",
        "author": "Novoneel Chakraborty",
        "group": "personal",
        "cover": 13312251,
        "work": "/works/OL25735020W"
    },
    {
        "title": "Marry Me, Stranger",
        "author": "Novoneel Chakraborty",
        "group": "personal",
        "cover": 12665772,
        "work": "/works/OL27684250W"
    },
    {
        "title": "Origin",
        "author": "Dan Brown",
        "group": "personal",
        "cover": 11013590,
        "work": "/works/OL17878702W"
    },
    {
        "title": "Inferno",
        "author": "Dan Brown",
        "group": "personal",
        "cover": 9322673,
        "work": "/works/OL16804289W"
    },
    {
        "title": "Digital Fortress",
        "author": "Dan Brown",
        "group": "personal",
        "cover": 8396115,
        "work": "/works/OL76836W"
    },
    {
        "title": "The Da Vinci Code",
        "author": "Dan Brown",
        "group": "personal",
        "cover": 9255229,
        "work": "/works/OL76837W"
    },
    {
        "title": "Harry Potter and the Chamber of Secrets",
        "author": "J.K. Rowling",
        "group": "personal",
        "cover": 15158664,
        "work": "/works/OL82537W"
    },
    {
        "title": "The Odyssey",
        "author": "Homer",
        "group": "personal",
        "cover": 8100018,
        "work": "/works/OL17812254W"
    },
    {
        "title": "Romeo and Juliet",
        "author": "William Shakespeare",
        "group": "personal",
        "cover": 8257991,
        "work": "/works/OL362427W"
    },
    {
        "title": "To Kill a Mockingbird",
        "author": "Harper Lee",
        "group": "personal",
        "cover": 14351077,
        "work": "/works/OL3140822W"
    },
    {
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald",
        "group": "personal",
        "cover": 10590366,
        "work": "/works/OL468431W"
    },
    {
        "title": "Kidnapped the Wrong Sister",
        "author": "Marie Kelly",
        "group": "personal",
        "cover": null,
        "work": null
    },
    {
        "title": "Sapiens",
        "author": "Yuval Noah Harari",
        "group": "personal",
        "cover": 8634250,
        "work": "/works/OL17075811W"
    },
    {
        "title": "The Power of Your Subconscious Mind",
        "author": "Joseph Murphy",
        "group": "personal",
        "cover": 6553019,
        "work": "/works/OL55806W"
    },
    {
        "title": "P.S. I Love You",
        "author": "Cecelia Ahern",
        "group": "personal",
        "cover": 4995410,
        "work": "/works/OL5727029W"
    },
    {
        "title": "Julius Caesar",
        "author": "William Shakespeare",
        "group": "personal",
        "cover": 7901303,
        "work": "/works/OL362702W"
    },
    {
        "title": "A Midsummer Night's Dream",
        "author": "William Shakespeare",
        "group": "personal",
        "cover": 7205924,
        "work": "/works/OL259010W"
    },
    {
        "title": "Twisted Love",
        "author": "Ana Huang",
        "group": "personal",
        "cover": 12940491,
        "work": "/works/OL24390422W"
    },
    {
        "title": "How to Kill Men and Get Away With It",
        "author": "Katy Brent",
        "group": "personal",
        "cover": 14845876,
        "work": "/works/OL28802560W"
    },
    {
        "title": "I Too Had a Love Story",
        "author": "Ravinder Singh",
        "group": "personal",
        "cover": 14428236,
        "work": "/works/OL16793664W"
    },
    {
        "title": "Can Love Happen Twice?",
        "author": "Ravinder Singh",
        "group": "personal",
        "cover": 13320267,
        "work": "/works/OL16586187W"
    },
    {
        "title": "Like It Happened Yesterday",
        "author": "Ravinder Singh",
        "group": "personal",
        "cover": 7516058,
        "work": "/works/OL17406609W"
    },
    {
        "title": "Your Dreams Are Mine Now",
        "author": "Ravinder Singh",
        "group": "personal",
        "cover": 13242156,
        "work": "/works/OL17298338W"
    },
    {
        "title": "Tell Me a Story",
        "author": "Ravinder Singh",
        "group": "personal",
        "cover": null,
        "work": "/works/OL29143051W"
    },
    {
        "title": "Will You Still Love Me?",
        "author": "Ravinder Singh",
        "group": "personal",
        "cover": null,
        "work": "/works/OL25264596W"
    },
    {
        "title": "It Started with a Friend Request",
        "author": "Sudeep Nagarkar",
        "group": "personal",
        "cover": 12698727,
        "work": "/works/OL25735602W"
    },
    {
        "title": "Sorry, You're Not My Type",
        "author": "Sudeep Nagarkar",
        "group": "personal",
        "cover": 13452940,
        "work": "/works/OL31468826W"
    },
    {
        "title": "You're the Password to My Life",
        "author": "Sudeep Nagarkar",
        "group": "personal",
        "cover": 10875715,
        "work": "/works/OL24350706W"
    },
    {
        "title": "You're Trending in My Dreams",
        "author": "Sudeep Nagarkar",
        "group": "personal",
        "cover": 13247432,
        "work": "/works/OL25734739W"
    },
    {
        "title": "She Swiped Right into My Heart",
        "author": "Sudeep Nagarkar",
        "group": "personal",
        "cover": 13500468,
        "work": "/works/OL25742874W"
    },
    {
        "title": "Of Course I Love You...! Till I Find Someone Better...",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 7927345,
        "work": "/works/OL13652773W"
    },
    {
        "title": "Now That You're Rich... Let's Fall in Love",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 13883001,
        "work": "/works/OL29137078W"
    },
    {
        "title": "She Broke Up, I Didn't!",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 12581982,
        "work": "/works/OL27061957W"
    },
    {
        "title": "Ohh Yes I am Single...!",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": null,
        "work": null
    },
    {
        "title": "You Were My Crush",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 13178227,
        "work": "/works/OL25264564W"
    },
    {
        "title": "If It's Not Forever, It's Not Love",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 14477735,
        "work": "/works/OL33692632W"
    },
    {
        "title": "Till the Last Breath",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 15155837,
        "work": "/works/OL27371408W"
    },
    {
        "title": "Someone Like You",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 10873183,
        "work": "/works/OL24348672W"
    },
    {
        "title": "Hold My Hand",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 15121935,
        "work": "/works/OL25157425W"
    },
    {
        "title": "When Only Love Remains",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 10316221,
        "work": "/works/OL20979379W"
    },
    {
        "title": "The World's Best Boyfriend",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 11369925,
        "work": "/works/OL24670649W"
    },
    {
        "title": "Our Impossible Love",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 10864807,
        "work": "/works/OL24341425W"
    },
    {
        "title": "The Girl of My Dreams",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 11529074,
        "work": "/works/OL24774502W"
    },
    {
        "title": "The Boy Who Loved",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 11543070,
        "work": "/works/OL24784885W"
    },
    {
        "title": "The Boy with a Broken Heart",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": null,
        "work": null
    },
    {
        "title": "The Perfect Us",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": null,
        "work": null
    },
    {
        "title": "Wish I Could Tell You",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 10499429,
        "work": "/works/OL22833572W"
    },
    {
        "title": "Pocketful O' Stories",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 14124951,
        "work": "/works/OL28016010W"
    },
    {
        "title": "A Touch of Eternity",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 15430266,
        "work": "/works/OL26510054W"
    },
    {
        "title": "When I Am with You",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": 15278806,
        "work": "/works/OL29205885W"
    },
    {
        "title": "World's Best Girlfriend",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": null,
        "work": null
    },
    {
        "title": "The English Teacher",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": null,
        "work": null
    },
    {
        "title": "While We Wait",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": null,
        "work": null
    },
    {
        "title": "All Our Tomorrows",
        "author": "Durjoy Datta",
        "group": "personal",
        "cover": null,
        "work": null
    },
    {
        "title": "Five Point Someone",
        "author": "Chetan Bhagat",
        "group": "personal",
        "cover": 6832129,
        "work": "/works/OL5762090W"
    },
    {
        "title": "One Night @ the Call Center",
        "author": "Chetan Bhagat",
        "group": "personal",
        "cover": 212576,
        "work": "/works/OL5762087W"
    },
    {
        "title": "The 3 Mistakes of My Life",
        "author": "Chetan Bhagat",
        "group": "personal",
        "cover": 7434198,
        "work": "/works/OL5762086W"
    },
    {
        "title": "2 States",
        "author": "Chetan Bhagat",
        "group": "personal",
        "cover": 6994571,
        "work": "/works/OL15029319W"
    },
    {
        "title": "Revolution 2020",
        "author": "Chetan Bhagat",
        "group": "personal",
        "cover": 7011589,
        "work": "/works/OL16459607W"
    },
    {
        "title": "What Young India Wants",
        "author": "Chetan Bhagat",
        "group": "personal",
        "cover": 8558486,
        "work": "/works/OL19641853W"
    },
    {
        "title": "Half Girlfriend",
        "author": "Chetan Bhagat",
        "group": "personal",
        "cover": 8783246,
        "work": "/works/OL17078944W"
    },
    {
        "title": "Making India Awesome",
        "author": "Chetan Bhagat",
        "group": "personal",
        "cover": 10567417,
        "work": "/works/OL22900527W"
    },
    {
        "title": "One Indian Girl",
        "author": "Chetan Bhagat",
        "group": "personal",
        "cover": 10117751,
        "work": "/works/OL20816321W"
    },
    {
        "title": "The Girl in Room 105",
        "author": "Chetan Bhagat",
        "group": "personal",
        "cover": 9637345,
        "work": "/works/OL20764592W"
    },
    {
        "title": "Why We Sleep",
        "author": "Matthew Walker",
        "group": "personal",
        "cover": 8814155,
        "work": "/works/OL20168133W"
    },
    {
        "title": "The Richest Man in Babylon",
        "author": "George S. Clason",
        "group": "personal",
        "cover": 10491331,
        "work": "/works/OL8165007W"
    },
    {
        "title": "The Monk Who Sold His Ferrari",
        "author": "Robin Sharma",
        "group": "personal",
        "cover": 48817,
        "work": "/works/OL276492W"
    },
    {
        "title": "The Girls Before",
        "author": "Kate Alice Marshall",
        "group": "personal",
        "cover": null,
        "work": "/works/OL45345541W"
    },
    {
        "title": "All the Other Mothers Hate Me",
        "author": "Sarah Harman",
        "group": "personal",
        "cover": 15638663,
        "work": "/works/OL42415174W"
    },
    {
        "title": "The White Tiger",
        "author": "Aravind Adiga",
        "group": "personal",
        "cover": 2787359,
        "work": "/works/OL9740815W"
    },
    {
        "title": "The Look of Love",
        "author": "Bella Andre",
        "group": "personal",
        "cover": 10043519,
        "work": "/works/OL19965366W"
    },
    {
        "title": "Shakuni: Master of the Game",
        "author": "Ashutosh Nadkar",
        "group": "personal",
        "cover": null,
        "work": null
    },
    {
        "title": "Where Rainbows End",
        "author": "Cecelia Ahern",
        "group": "personal",
        "cover": 11688,
        "work": "/works/OL5727025W"
    },
    {
        "title": "Tharki: Indori Ishq",
        "author": "Kunal Marathe",
        "group": "personal",
        "cover": null,
        "work": null
    },
    {
        "title": "All Rights Reserved for You",
        "author": "Sudeep Nagarkar",
        "group": "personal",
        "cover": 12689169,
        "work": "/works/OL20410752W"
    },
    {
        "title": "Good Material",
        "author": "Dolly Alderton",
        "group": "personal",
        "cover": 14824684,
        "work": "/works/OL35714854W"
    },
    {
        "title": "The Summer of Broken Rules",
        "author": "K. L. Walther",
        "group": "personal",
        "cover": 12410810,
        "work": "/works/OL25763548W"
    },
    {
        "title": "The Midnight Library",
        "author": "Matt Haig",
        "group": "suggestion",
        "cover": 10313767,
        "work": "/works/OL20965973W"
    },
    {
        "title": "A Man Called Ove",
        "author": "Fredrik Backman",
        "group": "suggestion",
        "cover": 15524161,
        "work": "/works/OL46915677W"
    },
    {
        "title": "Anxious People",
        "author": "Fredrik Backman",
        "group": "suggestion",
        "cover": 10087939,
        "work": "/works/OL20793817W"
    },
    {
        "title": "Beartown",
        "author": "Fredrik Backman",
        "group": "suggestion",
        "cover": 11202500,
        "work": "/works/OL20654696W"
    },
    {
        "title": "A Thousand Splendid Suns",
        "author": "Khaled Hosseini",
        "group": "personal",
        "cover": 8579790,
        "work": "/works/OL5782000W"
    },
    {
        "title": "The Kite Runner",
        "author": "Khaled Hosseini",
        "group": "personal",
        "cover": 14846827,
        "work": "/works/OL5781992W"
    },
    {
        "title": "And the Mountains Echoed",
        "author": "Khaled Hosseini",
        "group": "suggestion",
        "cover": 7258558,
        "work": "/works/OL16804912W"
    },
    {
        "title": "The Book Thief",
        "author": "Markus Zusak",
        "group": "suggestion",
        "cover": 15267110,
        "work": "/works/OL5819456W"
    },
    {
        "title": "All the Light We Cannot See",
        "author": "Anthony Doerr",
        "group": "suggestion",
        "cover": 14559680,
        "work": "/works/OL16821606W"
    },
    {
        "title": "Where the Crawdads Sing",
        "author": "Delia Owens",
        "group": "suggestion",
        "cover": 8362947,
        "work": "/works/OL18766691W"
    },
    {
        "title": "Eleanor Oliphant Is Completely Fine",
        "author": "Gail Honeyman",
        "group": "suggestion",
        "cover": 8415055,
        "work": "/works/OL19781733W"
    },
    {
        "title": "Project Hail Mary",
        "author": "Andy Weir",
        "group": "suggestion",
        "cover": 11200092,
        "work": "/works/OL21745884W"
    },
    {
        "title": "The Martian",
        "author": "Andy Weir",
        "group": "suggestion",
        "cover": 11447888,
        "work": "/works/OL17091839W"
    },
    {
        "title": "Dune",
        "author": "Frank Herbert",
        "group": "suggestion",
        "cover": 11481354,
        "work": "/works/OL893414W"
    },
    {
        "title": "Fahrenheit 451",
        "author": "Ray Bradbury",
        "group": "suggestion",
        "cover": 12993656,
        "work": "/works/OL103123W"
    },
    {
        "title": "1984",
        "author": "George Orwell",
        "group": "suggestion",
        "cover": 9267242,
        "work": "/works/OL1168083W"
    },
    {
        "title": "Animal Farm",
        "author": "George Orwell",
        "group": "suggestion",
        "cover": 11261770,
        "work": "/works/OL1168007W"
    },
    {
        "title": "Brave New World",
        "author": "Aldous Huxley",
        "group": "suggestion",
        "cover": 8231823,
        "work": "/works/OL64365W"
    },
    {
        "title": "Never Let Me Go",
        "author": "Kazuo Ishiguro",
        "group": "suggestion",
        "cover": 1047334,
        "work": "/works/OL59038W"
    },
    {
        "title": "Klara and the Sun",
        "author": "Kazuo Ishiguro",
        "group": "suggestion",
        "cover": 10648686,
        "work": "/works/OL20883297W"
    },
    {
        "title": "The Remains of the Day",
        "author": "Kazuo Ishiguro",
        "group": "suggestion",
        "cover": 95742,
        "work": "/works/OL59048W"
    },
    {
        "title": "The Night Circus",
        "author": "Erin Morgenstern",
        "group": "suggestion",
        "cover": 8773134,
        "work": "/works/OL16086747W"
    },
    {
        "title": "The Starless Sea",
        "author": "Erin Morgenstern",
        "group": "suggestion",
        "cover": 9084503,
        "work": "/works/OL20416941W"
    },
    {
        "title": "The Invisible Life of Addie LaRue",
        "author": "V. E. Schwab",
        "group": "suggestion",
        "cover": 10092261,
        "work": "/works/OL20796936W"
    },
    {
        "title": "Piranesi",
        "author": "Susanna Clarke",
        "group": "suggestion",
        "cover": 10226290,
        "work": "/works/OL20893680W"
    },
    {
        "title": "Jonathan Strange & Mr Norrell",
        "author": "Susanna Clarke",
        "group": "suggestion",
        "cover": 525391,
        "work": "/works/OL5703422W"
    },
    {
        "title": "The House in the Cerulean Sea",
        "author": "T. J. Klune",
        "group": "suggestion",
        "cover": 9312772,
        "work": "/works/OL20656224W"
    },
    {
        "title": "Before the Coffee Gets Cold",
        "author": "Toshikazu Kawaguchi",
        "group": "suggestion",
        "cover": 15506209,
        "work": "/works/OL46905835W"
    },
    {
        "title": "Convenience Store Woman",
        "author": "Sayaka Murata",
        "group": "suggestion",
        "cover": 9315164,
        "work": "/works/OL19744024W"
    },
    {
        "title": "The Travelling Cat Chronicles",
        "author": "Hiro Arikawa",
        "group": "suggestion",
        "cover": 15473297,
        "work": "/works/OL44306537W"
    },
    {
        "title": "The Vegetarian",
        "author": "Han Kang",
        "group": "personal",
        "cover": 7412625,
        "work": "/works/OL17334243W"
    },
    {
        "title": "The Hen Who Dreamed She Could Fly",
        "author": "Sun-mi Hwang",
        "group": "suggestion",
        "cover": 7277009,
        "work": "/works/OL16816425W"
    },
    {
        "title": "The Alchemist",
        "author": "Paulo Coelho",
        "group": "personal",
        "cover": 15075893,
        "work": "/works/OL42974242W"
    },
    {
        "title": "The Little Prince",
        "author": "Antoine de Saint-Exupéry",
        "group": "suggestion",
        "cover": 13578797,
        "work": "/works/OL34814029W"
    },
    {
        "title": "The Forty Rules of Love",
        "author": "Elif Shafak",
        "group": "suggestion",
        "cover": 9078986,
        "work": "/works/OL20411060W"
    },
    {
        "title": "The Island of Missing Trees",
        "author": "Elif Shafak",
        "group": "suggestion",
        "cover": 11570235,
        "work": "/works/OL24803806W"
    },
    {
        "title": "The God of Small Things",
        "author": "Arundhati Roy",
        "group": "suggestion",
        "cover": 10513792,
        "work": "/works/OL1052133W"
    },
    {
        "title": "The Namesake",
        "author": "Jhumpa Lahiri",
        "group": "personal",
        "cover": 12052,
        "work": "/works/OL264877W"
    },
    {
        "title": "Interpreter of Maladies",
        "author": "Jhumpa Lahiri",
        "group": "suggestion",
        "cover": 4915588,
        "work": "/works/OL2001058W"
    },
    {
        "title": "A Fine Balance",
        "author": "Rohinton Mistry",
        "group": "suggestion",
        "cover": 8348310,
        "work": "/works/OL2980902W"
    },
    {
        "title": "The Palace of Illusions",
        "author": "Chitra Banerjee Divakaruni",
        "group": "suggestion",
        "cover": 2412074,
        "work": "/works/OL1926995W"
    },
    {
        "title": "The Forest of Enchantments",
        "author": "Chitra Banerjee Divakaruni",
        "group": "suggestion",
        "cover": 15224810,
        "work": "/works/OL42352827W"
    },
    {
        "title": "The Housemaid",
        "author": "Freida McFadden",
        "group": "personal",
        "cover": 15105883,
        "work": "/works/OL27729743W"
    },
    {
        "title": "Gone Girl",
        "author": "Gillian Flynn",
        "group": "suggestion",
        "cover": 8368314,
        "work": "/works/OL16239762W"
    },
    {
        "title": "The Silent Patient",
        "author": "Alex Michaelides",
        "group": "suggestion",
        "cover": 9407338,
        "work": "/works/OL19096402W"
    },
    {
        "title": "The Thursday Murder Club",
        "author": "Richard Osman",
        "group": "suggestion",
        "cover": 10201431,
        "work": "/works/OL20878311W"
    },
    {
        "title": "Murder on the Orient Express",
        "author": "Agatha Christie",
        "group": "personal",
        "cover": 11100465,
        "work": "/works/OL471576W"
    },
    {
        "title": "And Then There Were None",
        "author": "Agatha Christie",
        "group": "personal",
        "cover": 11172296,
        "work": "/works/OL471565W"
    },
    {
        "title": "Rebecca",
        "author": "Daphne du Maurier",
        "group": "suggestion",
        "cover": 8238729,
        "work": "/works/OL36633W"
    },
    {
        "title": "Little Women",
        "author": "Louisa May Alcott",
        "group": "personal",
        "cover": 8775559,
        "work": "/works/OL29983W"
    }
];
