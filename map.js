// ─────────────────────────
// CHAPTER INFORMATION
// ─────────────────────────

const chapters = [

    {
        id: "cana",

        number: "01",

        location: "Cana",

        title: "The Wedding at Cana",

        reference: "John 2:1–11",

        timeline: "John 2",

        color: "#ddc5f3",

        description:
            "A wedding celebration is underway in Cana. Music fills the courtyard, guests are enjoying themselves, and the servants are beginning to worry. The wine has run out.",

        question:
            "Does witnessing a miracle automatically lead to belief?"
    },

    {
        id: "samaria",

        number: "02",

        location: "Samaria",

        title: "The Woman at the Well",

        reference: "John 4:4–42",

        timeline: "John 4",

        color: "#a8dff5",

        description:
            "At noon, a Samaritan woman arrives at Jacob's well to collect water. A tired Jewish traveler asks her for a drink. Their unexpected conversation will reach an entire community.",

        question:
            "Whose testimony do we listen to?"
    },

    {
        id: "bethany",

        number: "03",

        location: "Bethany",

        title: "Martha and Lazarus",

        reference: "John 11:17–44",

        timeline: "John 11",

        color: "#b8dfa1",

        description:
            "Lazarus has been dead for four days. When Martha hears that Jesus is approaching, she goes out to meet him, carrying both grief and trust.",

        question:
            "Can someone believe before seeing?"
    },

    {
        id: "jerusalem",

        number: "04",

        location: "Jerusalem",

        title: "The Empty Tomb",

        reference: "John 20:1–18",

        timeline: "John 20",

        color: "#f5c2cb",

        description:
            "While it is still dark, Mary Magdalene approaches the tomb. The stone has been removed. She believes someone has taken Jesus's body away.",

        question:
            "What is the difference between seeing and recognizing?"
    }
];


// ─────────────────────────
// LANDMARK ILLUSTRATIONS
// ─────────────────────────

const landmarkArt = {

    cana: `
        <svg viewBox="0 0 140 110" class="location-art">

            <ellipse cx="70" cy="96"
                rx="61" ry="10"
                fill="#689951" opacity=".45"/>

            <rect x="26" y="40"
                width="84" height="52"
                rx="6" fill="#ffe0a8"/>

            <path d="M110 40 L126 32 L126 82 L110 92Z"
                fill="#d6aa75"/>

            <rect x="20" y="31"
                width="96" height="12"
                rx="4" fill="#d88757"/>

            <path d="M20 31 L36 23 L132 23 L116 31Z"
                fill="#f5ad79"/>

            <rect x="47" y="12"
                width="45" height="20"
                rx="4" fill="#ffeabe"/>

            <rect x="42" y="7"
                width="55" height="8"
                rx="3" fill="#d88757"/>

            <path d="M57 92 V66
                     Q68 45 79 66 V92Z"
                fill="#926040"/>

            <rect x="34" y="53"
                width="14" height="17"
                rx="3" fill="#568e8b"/>

            <rect x="87" y="53"
                width="14" height="17"
                rx="3" fill="#568e8b"/>

            <path d="M12 65 Q35 88 59 57"
                stroke="#648b44"
                stroke-width="4"
                fill="none"/>

            <g fill="#9e72b8">
                <circle cx="19" cy="72" r="7"/>
                <circle cx="30" cy="72" r="7"/>
                <circle cx="24" cy="82" r="7"/>
                <circle cx="24" cy="91" r="5"/>
            </g>

            <ellipse cx="113" cy="85"
                rx="11" ry="14"
                fill="#bd734c"/>

            <ellipse cx="113" cy="73"
                rx="9" ry="4"
                fill="#efac76"/>

        </svg>
    `,

    samaria: `
        <svg viewBox="0 0 140 110" class="location-art">

            <ellipse cx="70" cy="96"
                rx="58" ry="10"
                fill="#689951" opacity=".45"/>

            <rect x="32" y="24"
                width="9" height="58"
                rx="3" fill="#96603b"/>

            <rect x="98" y="24"
                width="9" height="58"
                rx="3" fill="#96603b"/>

            <path d="M15 31 L70 5 L125 31Z"
                fill="#df9065"/>

            <rect x="14" y="29"
                width="112" height="8"
                rx="4" fill="#b66c45"/>

            <rect x="27" y="60"
                width="86" height="29"
                fill="#d1bd99"/>

            <ellipse cx="70" cy="88"
                rx="43" ry="12"
                fill="#d1bd99"/>

            <ellipse cx="70" cy="60"
                rx="43" ry="15"
                fill="#f6e4be"/>

            <ellipse cx="70" cy="60"
                rx="32" ry="9"
                fill="#77bfd0"/>

            <path d="M70 36 V59"
                stroke="#80593c"
                stroke-width="3"/>

            <path d="M58 48 H82 L79 62 H61Z"
                fill="#a8734e"/>

            <ellipse cx="116" cy="84"
                rx="12" ry="15"
                fill="#d78258"/>

            <ellipse cx="116" cy="71"
                rx="8" ry="4"
                fill="#f7ae78"/>

            <path d="M125 75
                     Q142 83 125 91"
                stroke="#bd6f49"
                stroke-width="5"
                fill="none"/>

        </svg>
    `,

    bethany: `
        <svg viewBox="0 0 140 110" class="location-art">

            <ellipse cx="70" cy="96"
                rx="60" ry="10"
                fill="#689951" opacity=".45"/>

            <rect x="23" y="42"
                width="79" height="49"
                rx="5" fill="#f4d9aa"/>

            <rect x="17" y="34"
                width="91" height="12"
                rx="4" fill="#d58a61"/>

            <rect x="35" y="18"
                width="43" height="18"
                rx="3" fill="#ffe7ba"/>

            <rect x="30" y="12"
                width="53" height="9"
                rx="4" fill="#df9569"/>

            <path d="M50 91 V66
                     Q61 44 72 66 V91Z"
                fill="#8a5c3c"/>

            <rect x="29" y="57"
                width="13" height="16"
                rx="3" fill="#659c92"/>

            <rect x="102" y="53"
                width="9" height="41"
                rx="4" fill="#986a43"/>

            <circle cx="106" cy="39"
                r="24" fill="#639c60"/>

            <circle cx="91" cy="51"
                r="18" fill="#86b871"/>

            <circle cx="121" cy="50"
                r="17" fill="#74aa65"/>

            <circle cx="104" cy="25"
                r="15" fill="#9bc77e"/>

            <g fill="#f9cf74">
                <circle cx="96" cy="48" r="4"/>
                <circle cx="116" cy="36" r="4"/>
                <circle cx="112" cy="57" r="4"/>
            </g>

        </svg>
    `,

    jerusalem: `
        <svg viewBox="0 0 140 110" class="location-art">

            <ellipse cx="70" cy="96"
                rx="62" ry="10"
                fill="#689951" opacity=".45"/>

            <path d="M17 91
                     Q6 60 29 39
                     Q45 12 79 23
                     Q116 23 121 68
                     L121 91Z"
                fill="#b7ae96"/>

            <path d="M24 75
                     Q17 41 53 28
                     Q91 16 110 52"
                stroke="#d9d1b8"
                stroke-width="12"
                stroke-linecap="round"
                fill="none"/>

            <path d="M47 91 V65
                     Q47 38 67 38
                     Q87 38 87 65
                     V91Z"
                fill="#5d574d"/>

            <path d="M55 89 V66
                     Q55 48 67 48
                     Q80 48 80 66
                     V89Z"
                fill="#403c37"/>

            <circle cx="106" cy="77"
                r="24" fill="#cec5aa"/>

            <circle cx="103" cy="73"
                r="19" fill="#e5ddc5"/>

            <g fill="#82b376">
                <circle cx="20" cy="83" r="12"/>
                <circle cx="32" cy="88" r="10"/>
                <circle cx="125" cy="88" r="9"/>
            </g>

            <g fill="#f6a7b7">
                <circle cx="16" cy="77" r="5"/>
                <circle cx="29" cy="83" r="5"/>
                <circle cx="122" cy="85" r="5"/>
            </g>

        </svg>
    `
};


// ─────────────────────────
// CREATE THE MAP SCREEN
// ─────────────────────────

const worldMap = document.createElement("section");

worldMap.id = "world-map";

worldMap.hidden = true;

worldMap.innerHTML = `

    <div class="map-layout">

        <header class="map-header">

            <button
                class="map-nav-button"
                id="map-home">
                ← Home
            </button>

            <div class="map-heading">

                <h2>Along the Journey</h2>

                <p>Choose your destination</p>

            </div>

            <button
                class="map-nav-button"
                id="map-journal">
                My Journal
            </button>

        </header>

        <div class="map-landscape">

            <svg
                class="map-art"
                viewBox="0 0 1000 600"
                preserveAspectRatio="none"
                aria-hidden="true">

                <!-- Ocean ripples -->

                <g
                    stroke="#ffffff"
                    stroke-width="5"
                    fill="none"
                    opacity=".45"
                    stroke-linecap="round">

                    <path d="M30 160 Q50 175 70 160
                             Q90 175 110 160"/>

                    <path d="M830 80 Q850 95 870 80
                             Q890 95 910 80"/>

                    <path d="M850 500 Q870 515 890 500
                             Q910 515 930 500"/>

                    <path d="M40 430 Q60 445 80 430
                             Q100 445 120 430"/>

                </g>

                <!-- Island shadow -->

                <path
                    d="M150 135
                       Q220 15 410 45
                       Q570 10 740 105
                       Q930 140 895 300
                       Q960 430 786 530
                       Q650 595 490 540
                       Q300 590 165 480
                       Q40 380 125 270
                       Q70 210 150 135Z"
                    fill="#5b9da1"
                    transform="translate(0 18)"
                    opacity=".55"/>

                <!-- Sandy coastline -->

                <path
                    d="M150 135
                       Q220 15 410 45
                       Q570 10 740 105
                       Q930 140 895 300
                       Q960 430 786 530
                       Q650 595 490 540
                       Q300 590 165 480
                       Q40 380 125 270
                       Q70 210 150 135Z"
                    fill="#ffe1a3"
                    stroke="#fff1c4"
                    stroke-width="9"/>

                <!-- Green island -->

                <path
                    d="M165 144
                       Q225 37 410 64
                       Q570 28 729 121
                       Q904 150 876 298
                       Q936 421 773 512
                       Q650 570 490 519
                       Q310 568 179 462
                       Q64 378 146 270
                       Q94 209 165 144Z"
                    fill="#acd989"/>

                <!-- Grass patches -->

                <ellipse
                    cx="295" cy="153"
                    rx="125" ry="80"
                    fill="#bfe399"/>

                <ellipse
                    cx="680" cy="226"
                    rx="135" ry="77"
                    fill="#c5e6a1"/>

                <ellipse
                    cx="319" cy="390"
                    rx="125" ry="75"
                    fill="#bce498"/>

                <ellipse
                    cx="685" cy="450"
                    rx="122" ry="69"
                    fill="#c5e7a5"/>

                <!-- Winding footpath -->

                <path
                    d="M280 145
                       C450 105 490 255 680 222
                       C835 315 410 295 320 390
                       C420 520 580 380 700 462"
                    stroke="#f7d79b"
                    stroke-width="30"
                    fill="none"
                    stroke-linecap="round"/>

                <!-- Dotted journey route -->

                <path
                    d="M280 145
                       C450 105 490 255 680 222
                       C835 315 410 295 320 390
                       C420 520 580 380 700 462"
                    stroke="#b88a56"
                    stroke-width="5"
                    stroke-dasharray="3 14"
                    fill="none"
                    stroke-linecap="round"/>

                <!-- Small pond -->

                <ellipse
                    cx="205" cy="290"
                    rx="47" ry="28"
                    fill="#87cdd7"
                    stroke="#d6ebad"
                    stroke-width="8"/>

                <path
                    d="M180 287 Q197 296 217 287"
                    stroke="#d4f4f7"
                    stroke-width="4"
                    fill="none"
                    stroke-linecap="round"/>

                <!-- Decorative trees -->

                <g id="map-trees"></g>

                <!-- Decorative flowers -->

                <g id="map-flowers"></g>

            </svg>

            <div id="map-destinations"></div>

        </div>

        <nav
            class="map-timeline"
            id="map-timeline"
            aria-label="Gospel timeline">
        </nav>

    </div>

`;

document.body.appendChild(worldMap);


// ─────────────────────────
// DECORATIVE TREES
// ─────────────────────────

const treePositions = [

    [175, 190],
    [200, 215],
    [425, 96],
    [470, 106],
    [550, 120],

    [790, 210],
    [825, 244],
    [790, 305],

    [185, 370],
    [215, 400],

    [445, 365],
    [485, 345],

    [420, 490],
    [460, 500],

    [800, 420],
    [810, 458]

];

const mapTrees = document.getElementById("map-trees");

treePositions.forEach(([x, y], index) => {

    const size = 0.75 + (index % 4) * 0.12;

    mapTrees.insertAdjacentHTML(
        "beforeend",

        `<g transform="translate(${x} ${y}) scale(${size})">

            <ellipse
                cx="3" cy="8"
                rx="22" ry="8"
                fill="#739f57"
                opacity=".4"/>

            <rect
                x="-4" y="-11"
                width="8" height="21"
                rx="3"
                fill="#94633d"/>

            <circle
                cx="0" cy="-19" r="18"
                fill="#58985e"/>

            <circle
                cx="-10" cy="-17" r="12"
                fill="#73b36c"/>

            <circle
                cx="10" cy="-18" r="12"
                fill="#68a861"/>

            <circle
                cx="0" cy="-31" r="13"
                fill="#8dc878"/>

        </g>`
    );
});


// ─────────────────────────
// DECORATIVE FLOWERS
// ─────────────────────────

const flowerPositions = [

    [360, 100],
    [380, 112],
    [395, 92],

    [245, 245],
    [275, 270],
    [335, 260],

    [550, 175],
    [580, 190],

    [750, 350],
    [770, 370],

    [550, 480],
    [570, 490],

    [380, 490],
    [340, 475],

    [610, 335],
    [650, 350]

];

const mapFlowers =
    document.getElementById("map-flowers");

flowerPositions.forEach(([x, y], index) => {

    const colors = [
        "#fff7dd",
        "#ffacac",
        "#ffd46c",
        "#c99be7"
    ];

    mapFlowers.insertAdjacentHTML(
        "beforeend",

        `<g transform="translate(${x} ${y})">

            <circle
                r="6"
                fill="${colors[index % 4]}"/>

            <circle
                r="2.5"
                fill="#e5a441"/>

        </g>`
    );
});


// ─────────────────────────
// CREATE CLICKABLE LOCATIONS
// ─────────────────────────

const destinationContainer =
    document.getElementById("map-destinations");

const timelineContainer =
    document.getElementById("map-timeline");

chapters.forEach(chapter => {

    const location = document.createElement("button");

    location.className =
        `destination location-${chapter.id}`;

    location.innerHTML = `

        ${landmarkArt[chapter.id]}

        <div
            class="location-label"
            style="background:${chapter.color}">

            <span class="location-number">
                ${chapter.number}
            </span>

            ${chapter.location}

            <small>${chapter.reference}</small>

        </div>

    `;

    location.addEventListener("click", () => {

        showChapterPreview(chapter);
    });

    destinationContainer.appendChild(location);


    // Timeline button

    const timelineButton =
        document.createElement("button");

    timelineButton.className = "timeline-stop";

    timelineButton.innerHTML = `

        <span
            class="timeline-circle"
            style="background:${chapter.color}">

            ${chapter.number}

        </span>

        ${chapter.timeline}

    `;

    timelineButton.addEventListener("click", () => {

        showChapterPreview(chapter);
    });

    timelineContainer.appendChild(timelineButton);
});


// ─────────────────────────
// CHAPTER PREVIEW WINDOW
// ─────────────────────────

const chapterPreview = document.createElement("dialog");

chapterPreview.id = "chapter-preview";

document.body.appendChild(chapterPreview);

function showChapterPreview(chapter) {

    chapterPreview.innerHTML = `

        <span
            class="chapter-number"
            style="background:${chapter.color}">

            Chapter ${chapter.number}

        </span>

        <div>
            ${landmarkArt[chapter.id]}
        </div>

        <h2>${chapter.title}</h2>

        <p class="chapter-reference">
            ${chapter.reference}
        </p>

        <p>${chapter.description}</p>

        <p class="chapter-question">
            ${chapter.question}
        </p>

        <button id="enter-chapter">
            Enter ${chapter.location} →
        </button>

        <button
            class="preview-back"
            id="back-to-map">

            Back to map

        </button>
    `;

    document.getElementById("back-to-map")
        .addEventListener("click", () => {

            chapterPreview.close();
        });

    document.getElementById("enter-chapter")
        .addEventListener("click", () => {

            chapterPreview.close();

            enterChapter(chapter);
        });

    chapterPreview.showModal();
}


// ─────────────────────────
// ENTER A CHAPTER
// ─────────────────────────

function enterChapter(chapter) {

    worldMap.hidden = true;

    startDialogue([

        {
            name: "Narrator",
            text: chapter.title + " — " + chapter.reference
        },

        {
            name: "Narrator",
            text: chapter.description
        },

        {
            name: "Reflect",
            text: chapter.question,

            choices: [

                {
                    text: "Return to map",
                    action: showWorldMap
                }
            ]
        }
    ]);
}


// ─────────────────────────
// OPEN THE WORLD MAP
// ─────────────────────────

function showWorldMap() {

    closeDialogue();

    worldMap.hidden = false;

    document.getElementById("welcome").inert = true;

    document.getElementById("map-home").focus();
}


// ─────────────────────────
// RETURN TO HOMEPAGE
// ─────────────────────────

function returnHome() {

    worldMap.hidden = true;

    document.getElementById("welcome").inert = false;

    closeDialogue();
}

document.getElementById("map-home")
    .addEventListener("click", returnHome);


// ─────────────────────────
// JOURNAL PREVIEW
// ─────────────────────────

document.getElementById("map-journal")
    .addEventListener("click", () => {

        chapterPreview.innerHTML = `

            <h2>My Journey</h2>

            <p>
                Four questions to carry with you
                through the Gospel of John.
            </p>

            ${chapters.map(chapter => `

                <div style="
                    background:${chapter.color};
                    padding:14px;
                    border-radius:18px;
                    margin:12px 0;
                    text-align:left;
                ">

                    <strong>
                        ${chapter.number}.
                        ${chapter.location}
                    </strong>

                    <p style="
                        font-size:15px;
                        margin:6px 0;
                    ">
                        ${chapter.question}
                    </p>

                </div>

            `).join("")}

            <button id="close-journal">
                Back to map
            </button>
        `;

        document.getElementById("close-journal")
            .addEventListener("click", () => {

                chapterPreview.close();
            });

        chapterPreview.showModal();
    });