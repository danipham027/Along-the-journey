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

    if (typeof window[chapter.id + "Scene"] === "function") {

        worldMap.hidden = true;

        window[chapter.id + "Scene"]();

    } else {

        showWorldMap();
    }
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

    // ═══════════════════════════════════
// CHAPTER 2 — SAMARIA
// JOHN 4:4–42
// ═══════════════════════════════════

window.samariaScene = async function() {

    const d = document.createElement("dialog");

    d.className = "cana-fullscreen";

    d.innerHTML = `

        <button class="cana-map-button">
            ← Map
        </button>

        <header class="cana-title">

            <h2>Jacob’s Well</h2>

            <span>John 4 · Samaria</span>

        </header>

        <section class="cana-dialogue">

            <article
                class="cana-bubble"
                aria-live="polite">

                <span class="cana-name"></span>

                <p></p>

                <small class="cana-credit"></small>

            </article>

            <div class="cana-choices"></div>

        </section>
    `;

    document.body.append(d);

    const q = selector => d.querySelector(selector);

    q("button").onclick = () => d.close();

    d.onclose = () => {

        d.remove();

        showWorldMap();
    };

    d.showModal();


    // ─────────────────────────
    // CHARACTER NAMES
    // ─────────────────────────

    const J = "Jesus";

    const W = "Samaritan woman";

    const V = "Villagers";


    // ─────────────────────────
    // COMPLETE STORY
    // ─────────────────────────

    const lines = [

        [
            J,

            "Could you give me a drink?",

            "7",

            "Talk to the woman"
        ],

        [
            W,

            "You’re Jewish and I’m Samaritan. Why ask me for water?",

            "9",

            "Listen to Jesus"
        ],

        [
            J,

            "If you knew who was asking, you’d ask me for living water.",

            "10",

            "Examine the well"
        ],

        [
            W,

            "The well is deep. You have no bucket. Where would you get this water?",

            "11–12",

            "Ask Jesus"
        ],

        [
            J,

            "You’ll thirst again after drinking here. The water I give becomes a spring of eternal life.",

            "13–14",

            "Listen to her"
        ],

        [
            W,

            "Give me that water so I won’t have to keep coming back here!",

            "15",

            "Continue"
        ],

        [
            "Narrator",

            "Jesus asks her to call her husband. She says she has none. He knows she has had five husbands and the man she lives with now is not her husband.",

            "16–18",

            "Hear her question"
        ],

        [
            W,

            "You must be a prophet. Our ancestors worshiped on this mountain. Your people say Jerusalem. Where should we worship?",

            "19–20",

            "Ask Jesus"
        ],

        [
            J,

            "The hour is coming when worship won’t depend on either place. The Father seeks people who worship in spirit and truth.",

            "21–24",

            "Continue"
        ],

        [
            W,

            "When the Messiah comes, he’ll explain everything.",

            "25",

            "Listen to Jesus"
        ],

        [
            J,

            "I am he, the one speaking with you.",

            "26",

            "Leave the jar and go to town"
        ],

        [
            W,

            "Come and see the man who told me everything I’ve done. Could he be the Messiah?",

            "28–30",

            "Follow the villagers"
        ],

        [
            "Narrator",

            "Many believe because of her testimony. They invite Jesus to stay, and he spends two days with them.",

            "39–41",

            "Hear the villagers"
        ],

        [
            V,

            "We’ve heard him ourselves now. We know he’s the Savior of the world.",

            "42",

            "Reflect"
        ],

        [
            "Your reflection",

            "Whose words first moved the villagers to seek Jesus?",

            "39–42"
        ]
    ];


    // ─────────────────────────
    // DIALOGUE ENGINE
    // ─────────────────────────

    let i = 0;

    let paint = () => {};

    function show() {

        const [name, text, verse, next] = lines[i];

        q(".cana-name").textContent = name;

        q(".cana-name").style.background =

            name === W ? "#ffbf99" :

            name === V ? "#b7dfa5" :

            name === J ? "#f3b58d" :

            "#a8dff5";


        q("p").textContent = text;


        q("small").textContent =

            "John 4:" + verse + " · " +

            (
                i < 14

                ? "Adapted retelling"

                : i === 14

                ? "Reflection"

                : "Interpretation"
            );


        const row = q("div");

        row.replaceChildren();


        // Reflection options

        const choices = next

            ? [next]

            : [
                "The woman’s",
                "Jesus’s",
                "Both equally"
            ];


        for (const label of choices) {

            const b = document.createElement("button");

            b.textContent = label;

            b.onclick = () => {

                if (i === 15) {

                    d.close();

                    return;
                }


                // ─────────────────────────
                // SAVE THE REFLECTION
                // ─────────────────────────

                if (i === 14) {

                    const note =

                        "You chose “" + label + ".” " +

                        "John 4:39 credits the woman’s testimony first. " +

                        "In verse 42 the villagers speak from their own experience. " +

                        "Her question gave them a reason to go and listen, even before she sounded certain.";


                    try {

                        localStorage.setItem(
                            "samNote",
                            note
                        );

                    } catch {}


                    lines[15] = [

                        "Whose testimony matters?",

                        note,

                        "39–42",

                        "Return to map"
                    ];
                }

                i++;

                show();
            };

            row.append(b);
        }

        q("section").scrollTop = 0;

        row.firstChild.focus({
            preventScroll: true
        });

        paint();
    }

    show();


    // ═══════════════════════════════════
    // 3D ENVIRONMENT
    // ═══════════════════════════════════

    const T = await import(
        "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"
    );

    const { createJesus } = await import(
        "./characters.js"
    );

    if (!d.open) return;


    const s = new T.Scene();

    const c = new T.OrthographicCamera(
        -6, 6, 3, -3, 0.1, 80
    );

    const r = new T.WebGLRenderer({
        antialias: true
    });

    const cv = r.domElement;

    d.prepend(cv);


    // Blue afternoon sky

    s.background = new T.Color(0xa6dff7);

    c.position.set(0, 6, 18);

    c.lookAt(0, 1, 0);


    // Sunlight

    s.add(

        new T.HemisphereLight(

            0xfff9ee,

            0xffd8bf,

            2
        )
    );

    const sun = new T.DirectionalLight(
        0xffefd3,
        2
    );

    sun.position.set(-3, 6, 5);

    s.add(sun);


    // ─────────────────────────
    // OBJECT CREATION
    // ─────────────────────────

    function part(

        g,

        x, y, z,

        w, h, l,

        color,

        geo = new T.SphereGeometry(1, 20, 14)

    ) {

        const m = new T.Mesh(

            geo,

            new T.MeshStandardMaterial({
                color
            })
        );

        m.position.set(x, y, z);

        m.scale.set(w, h, l);

        g.add(m);

        return m;
    }


    const cube = new T.BoxGeometry();


    // ─────────────────────────
    // SANDY GROUND
    // ─────────────────────────

    part(

        s,

        0, -0.1, 0,

        70, 0.2, 19,

        0xf3cf91,

        cube
    );


    // ─────────────────────────
    // HILLS AND VILLAGE
    // ─────────────────────────

    for (let x = -12; x <= 12; x += 4) {

        // Green hills

        part(
            s,
            x, -0.6, -8,
            5, 1.65, 3,
            0x96bf76
        );


        // Sandstone walls

        part(
            s,
            x, 1, -5,
            1.8, 2, 1.7,
            0xffe3b4,
            cube
        );


        // Terracotta roofs

        part(
            s,
            x, 2, -5,
            2, 0.23, 2,
            0xc5724a,
            cube
        );


        // Wooden doors

        part(
            s,
            x, 0.6, -4.1,
            0.56, 1.2, 0.1,
            0x895538,
            cube
        );
    }


    // ─────────────────────────
    // OLIVE TREES
    // ─────────────────────────

    for (const x of [-8, -5.8, 5.8, 8]) {

        part(
            s,
            x, 0.8, -1,
            0.2, 1.6, 0.2,
            0x966342,
            cube
        );

        part(
            s,
            x, 2, -1,
            1, 1, 0.85,
            0x6fa86a
        );

        part(
            s,
            x - 0.5, 1.8, -1,
            0.75, 0.75, 0.7,
            0x84bc70
        );

        part(
            s,
            x + 0.5, 1.8, -1,
            0.75, 0.75, 0.7,
            0x75b572
        );
    }


    // ─────────────────────────
    // CHARACTER BUILDER
    // ─────────────────────────

    function person(x, color) {

        const a = new T.Group();

        a.position.x = x;

        s.add(a);


        // Robe

        part(
            a,
            0, 0.66, 0,
            1, 1, 1,
            color,

            new T.CylinderGeometry(
                0.34,
                0.56,
                1.32,
                24
            )
        );


        // Hair

        part(
            a,
            0, 2, -0.13,
            0.82, 0.84, 0.7,
            0x452b24
        );


        // Face

        part(
            a,
            0, 1.93, 0.13,
            0.68, 0.7, 0.62,
            0xb87550
        );


        for (const k of [-1, 1]) {

            // Eyes

            part(
                a,
                k * 0.25, 2, 0.71,
                0.06, 0.1, 0.04,
                0x332021
            );


            // Eye highlights

            part(
                a,
                k * 0.25 - 0.014,
                2.035,
                0.75,
                0.018, 0.019, 0.012,
                0xffffff
            );


            // Blush

            part(
                a,
                k * 0.41, 1.84, 0.64,
                0.08, 0.04, 0.03,
                0xea9071
            );


            // Arms

            part(
                a,
                k * 0.45, 0.9, 0,
                0.16, 0.37, 0.2,
                color
            );


            // Hands

            part(
                a,
                k * 0.48, 0.59, 0.04,
                0.12, 0.14, 0.13,
                0xb87550
            );
        }


        // Head covering

        part(
            a,
            0, 2.54, 0.24,
            0.73, 0.18, 0.52,
            color
        );


        // Mouth

        part(
            a,
            0, 1.75, 0.74,
            0.09, 0.026, 0.02,
            0x69372b
        );

        return a;
    }


    // ─────────────────────────
    // JESUS
    // ─────────────────────────

    const jesus = createJesus();

    jesus.position.x = 2.8;

    s.add(jesus);


    // ─────────────────────────
    // SAMARITAN WOMAN
    // ─────────────────────────

    const woman = person(-2.8, 0xce6144);


    // Long hair and golden earrings

    for (const side of [-1, 1]) {

        part(
            woman,
            side * 0.63,
            1.61,
            -0.06,
            0.19, 0.65, 0.3,
            0x452b24
        );

        part(
            woman,
            side * 0.67,
            1.72,
            0.22,
            0.065, 0.10, 0.065,
            0xffcd65
        );
    }


    // Golden belt

    part(
        woman,
        0, 0.72, 0,
        0.47, 0.06, 0.47,
        0xf8bd68
    );


    // ─────────────────────────
    // VILLAGERS
    // ─────────────────────────

    const a = person(-0.9, 0x527e72);

    const b = person(0.9, 0x8967ae);


    // ─────────────────────────
    // JACOB'S WELL
    // ─────────────────────────

    const well = new T.Group();

    s.add(well);


    // Individual stone bricks

    for (let n = 0; n < 36; n++) {

        const angle =

            n * Math.PI / 6 +

            Math.floor(n / 12) * Math.PI / 12;


        const stone = part(

            well,

            Math.sin(angle),

            0.18 + 0.36 * Math.floor(n / 12),

            Math.cos(angle),

            0.55, 0.35, 0.24,

            n % 2 ? 0xd7b790 : 0xecd2a8,

            cube
        );

        stone.rotation.y = angle;
    }


    // Blue water inside the well

    part(
        well,
        0, 0.93, 0,
        0.92, 0.04, 0.92,
        0x44b5db
    );


    // ─────────────────────────
    // CLAY WATER JAR
    // ─────────────────────────

    const jar = part(

        s,

        -1.64, 0.42, 1,

        0.34, 0.47, 0.34,

        0xbe603d
    );

    part(
        jar,
        0, 0.9, 0,
        0.68, 0.14, 0.68,
        0x753629
    );


    // ─────────────────────────
    // CHARACTER NAME TAGS
    // ─────────────────────────

    const tags = [W, V, J].map(name => {

        const t = document.createElement("span");

        t.className = "character-label";

        t.textContent = name;

        t.style.background =

            name === W ? "#ffbf99" :

            name === V ? "#b7dfa5" :

            "#f3b58d";

        d.append(t);

        return t;
    });


    // ─────────────────────────
    // INTERACTIVE SCENE
    // ─────────────────────────

    const ray = new T.Raycaster();

    let active = [];


    paint = () => {

        // At the well

        well.visible = i < 11;

        jar.visible = i < 11;


        // The woman goes to town

        a.visible = i >= 11;

        b.visible = i >= 11;

        jesus.visible = i !== 11;


        // Current speaker

        const speaker = lines[i][0];


        [woman, jesus, a, b].forEach((m, n) => {

            const speaking =
                [W, J, V, V][n] === speaker;

            m.scale.setScalar(
                speaking ? 1.08 : 1
            );
        });


        r.render(s, c);


        // Update character labels

        tags.forEach((t, n) => {

            const p = new T.Vector3(

                (n - 1) * 2.8,

                3.14,

                0

            ).project(c);


            t.hidden =

                (n === 1 && !a.visible) ||

                (n === 2 && !jesus.visible);


            t.style.left =
                (p.x + 1) * 50 + "%";

            t.style.top =
                (1 - p.y) * 50 + "%";


            t.classList.toggle(

                "speaking",

                speaker === t.textContent
            );
        });


        // Clickable objects for each stage

        active =

            i >= 14 ? [] :

            i === 2 ? [well] :

            i === 10 ? [jar] :

            i === 11 ? [a, b] :

            i === 12 ? [a, b] :

            i === 13 ? [a, b] :

            [woman, jesus];
    };


    // ─────────────────────────
    // RESPONSIVE CAMERA
    // ─────────────────────────

    function resize() {

        const w = window.innerWidth;

        const h = window.innerHeight;

        const H = Math.max(
            10,
            10 * h / w
        );

        c.left = -H * w / h / 2;

        c.right = -c.left;

        c.top = 0.41 * H;

        c.bottom = -0.59 * H;

        c.updateProjectionMatrix();

        r.setSize(w, h, false);

        paint();
    }


    // ─────────────────────────
    // CLICK DETECTION
    // ─────────────────────────

    function hit(e) {

        const rect = cv.getBoundingClientRect();

        ray.setFromCamera(

            {
                x: 2 * (e.clientX - rect.left)
                    / rect.width - 1,

                y: 1 - 2 * (e.clientY - rect.top)
                    / rect.height
            },

            c
        );

        return ray.intersectObjects(
            active,
            true
        ).length;
    }


    cv.onpointermove = e => {

        cv.style.cursor =
            hit(e) ? "pointer" : "default";
    };


    cv.onclick = e => {

        if (hit(e)) {

            q("div button").click();
        }
    };


    resize();

    window.addEventListener("resize", resize);


    // ─────────────────────────
    // CLEANUP
    // ─────────────────────────

    d.addEventListener("close", () => {

        window.removeEventListener(
            "resize",
            resize
        );

        s.traverse(m => {

            m.geometry?.dispose();

            m.material?.dispose();
        });

        r.dispose();
    });
};


// ═══════════════════════════════════
// SAMARIA JOURNAL ENTRY
// ═══════════════════════════════════

document.getElementById("map-journal")
    .addEventListener("click", () => {

        try {

            const note =
                localStorage.getItem("samNote");

            if (note) {

                const p = document.createElement("p");

                p.textContent = note;

                chapterPreview
                    .querySelectorAll("div")[1]
                    .append(p);
            }

        } catch {}
    });

    // ══════════════════════════════════════
// CHAPTERS 3 AND 4
// BETHANY AND JERUSALEM
// ══════════════════════════════════════

;(() => {

window.bethanyScene = () => garden(false);

window.jerusalemScene = () => garden(true);


// ─────────────────────────
// JOURNAL STORAGE
// ─────────────────────────

const keys = [
    "bethanyNote",
    "jerusalemNote"
];

document.getElementById("map-journal")
.addEventListener("click", () => {

    keys.forEach((key, i) => {

        try {

            const note = localStorage.getItem(key);

            if (note) {

                const p = document.createElement("p");

                p.textContent = note;

                chapterPreview
                    .querySelectorAll("div")[i + 2]
                    .append(p);
            }

        } catch {}
    });
});


// ══════════════════════════════════════
// SHARED STORY ENGINE
// ══════════════════════════════════════

async function garden(east) {

    const title = east

        ? "The Empty Tomb"

        : "Martha and Lazarus";

    const ch = east ? 20 : 11;

    const M = east

        ? "Mary Magdalene"

        : "Martha";

    const J = "Jesus";

    const N = "Narrator";


    // ═══════════════════════════════
    // CHAPTER 4 — JERUSALEM
    // ═══════════════════════════════

    const story = east ? [

        [
            M,
            "The stone is gone!",
            "1",
            "Look inside"
        ],

        [
            M,
            "They’ve taken the Lord away. We don’t know where they’ve put him.",
            "2",
            "Tell the disciples"
        ],

        [
            N,
            "Peter and the other disciple run to the tomb. Peter goes in first. The linen wrappings lie there, with the head cloth rolled up separately.",
            "3–7",
            "Inspect the cloths"
        ],

        [
            N,
            "The other disciple enters, sees and believes. They still haven’t understood the scripture about Jesus rising. Both go home.",
            "8–10",
            "Stay with Mary"
        ],

        [
            "Two angels",
            "Why are you crying?",
            "11–13",
            "Answer them"
        ],

        [
            M,
            "They’ve taken my Lord away, and I don’t know where they’ve put him.",
            "13",
            "Turn around"
        ],

        [
            "Stranger",
            "Why are you crying? Who are you looking for?",
            "14–15",
            "Ask the gardener"
        ],

        [
            M,
            "Sir, if you carried him away, tell me where you put him. I’ll go get him.",
            "15",
            "Listen to the stranger"
        ],

        [
            "Stranger",
            "Mary!",
            "16",
            "Turn toward his voice"
        ],

        [
            M,
            "Rabbouni! Teacher!",
            "16",
            "Listen to Jesus"
        ],

        [
            J,
            "Don’t hold on to me. Go tell my brothers that I’m ascending to my Father and yours, my God and yours.",
            "17",
            "Tell the disciples"
        ],

        [
            M,
            "I have seen the Lord!",
            "18",
            "Reflect"
        ]


    // ═══════════════════════════════
    // CHAPTER 3 — BETHANY
    // ═══════════════════════════════

    ] : [

        [
            M,
            "Lord, if you’d been here, my brother wouldn’t have died. Even now I trust that God will give you what you ask.",
            "17–22",
            "Listen to Jesus"
        ],

        [
            J,
            "Your brother will rise again.",
            "23",
            "Ask Martha"
        ],

        [
            M,
            "I know he’ll rise at the resurrection on the last day.",
            "24",
            "Listen to Jesus"
        ],

        [
            J,
            "I am the resurrection and the life. Those who believe in me will live even though they die. Do you believe this?",
            "25–26",
            "Hear Martha’s answer"
        ],

        [
            M,
            "Yes, Lord. I believe you are the Messiah, the Son of God.",
            "27",
            "Find her sister"
        ],

        [
            "Mary of Bethany",
            "Lord, if you’d been here, my brother wouldn’t have died.",
            "28–32",
            "Stay with Jesus"
        ],

        [
            N,
            "Jesus sees Mary and the mourners weeping. He asks where Lazarus lies. Jesus weeps too.",
            "33–37",
            "Go to the tomb"
        ],

        [
            J,
            "Take away the stone.",
            "38–39",
            "Listen to Martha"
        ],

        [
            M,
            "Lord, there will be a smell. He’s been dead four days.",
            "39",
            "Listen to Jesus"
        ],

        [
            J,
            "Didn’t I tell you that if you believed, you’d see God’s glory?",
            "40",
            "Roll away the stone"
        ],

        [
            N,
            "Jesus thanks the Father aloud so the people standing there may believe the Father sent him.",
            "41–42",
            "Listen to his call"
        ],

        [
            J,
            "Lazarus, come out!",
            "43",
            "Watch the opening"
        ],

        [
            N,
            "Lazarus comes out, his hands and feet bound in strips of cloth and his face wrapped.",
            "44",
            "Listen to Jesus"
        ],

        [
            J,
            "Unbind him and let him go.",
            "44",
            "Unbind Lazarus"
        ]
    ];


    // ═══════════════════════════════
    // REFLECTION QUESTIONS
    // ═══════════════════════════════

    const question = east

        ? "When does Mary recognize Jesus?"

        : "What comes first for Martha?";


    const options = east

        ? [
            "The empty tomb",
            "Seeing him",
            "Hearing her name"
        ]

        : [
            "Her confession",
            "Lazarus coming out",
            "Both together"
        ];


    // ═══════════════════════════════
    // THEOLOGICAL INTERPRETATIONS
    // ═══════════════════════════════

    const reading = east

        ? "Mary sees Jesus in verse 14 but takes him for the gardener. Only when he calls her by name does she answer as his student. Like the Samaritan woman, she then carries news to others (20:16–18)."

        : "Martha calls Jesus the Messiah in verse 27, before Lazarus comes out in verse 44. Her concern in verse 39 shows how trust can coexist with grief and practical uncertainty.";


    // ─────────────────────────
    // FULL SCREEN INTERFACE
    // ─────────────────────────

    const d = document.createElement("dialog");

    d.className = "cana-fullscreen";

    d.innerHTML = `

        <button class="cana-map-button">
            ← Map
        </button>

        <header class="cana-title">

            <h2>${title}</h2>

            <span>John ${ch}</span>

        </header>

        <section class="cana-dialogue">

            <article
                class="cana-bubble"
                aria-live="polite">

                <span class="cana-name"></span>

                <p></p>

                <small class="cana-credit"></small>

            </article>

            <div class="cana-choices"></div>

        </section>
    `;

    document.body.append(d);

    const q = x => d.querySelector(x);

    q("button").onclick = () => d.close();

    d.onclose = () => {

        d.remove();

        showWorldMap();
    };

    d.showModal();


    // ─────────────────────────
    // DIALOGUE AND PROGRESSION
    // ─────────────────────────

    let i = 0;

    let answer = "";

    let draw = () => {};


    function show() {

        const step = story[i];

        const [who, line, v, next] = step || [

            answer ? "Journal" : "Reflection",

            answer
                ? answer + " " + reading
                : question,

            east ? "14–18" : "27–44"
        ];


        q(".cana-name").textContent = who;


        q(".cana-name").style.background =

            who === M

                ? (east ? "#ffc8ce" : "#bee3a9")

                : "#ffcf99";


        q("p").textContent = line;


        q("small").textContent =

            "John " + ch + ":" + v + " · " +

            (
                step
                ? "Adapted retelling"

                : answer
                ? "Interpretation"

                : "Your response"
            );


        const row = q("div");

        row.replaceChildren();


        const choices = step

            ? [next]

            : answer

            ? ["Return to map"]

            : options;


        for (const label of choices) {

            const b = document.createElement("button");

            b.textContent = label;


            b.onclick = () => {

                if (answer) {

                    d.close();

                    return;
                }


                if (step) {

                    i++;

                } else {

                    answer =
                        "You chose “" + label + ".”";


                    try {

                        localStorage.setItem(

                            keys[+east],

                            answer + " " + reading
                        );

                    } catch {}
                }

                show();
            };

            row.append(b);
        }


        q("section").scrollTop = 0;

        row.firstChild.focus({
            preventScroll: true
        });

        draw(who);
    }

    show();


    // ═══════════════════════════════
    // 3D WORLD
    // ═══════════════════════════════

    const T = await import(
        "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"
    );

    const { createJesus } = await import(
        "./characters.js"
    );

    if (!d.open) return;


    const s = new T.Scene();

    const c = new T.OrthographicCamera(
        -6, 6, 4, -6, 0.1, 60
    );

    const r = new T.WebGLRenderer({
        antialias: true
    });

    const cv = r.domElement;

    d.prepend(cv);


    // Camera

    c.position.set(0, 5, 18);

    c.lookAt(0, 1, 0);


    // Lighting

    const sky = new T.HemisphereLight(
        0xfffaff,
        0xffddbb,
        1.6
    );

    const sun = new T.DirectionalLight(
        0xffdfad,
        2
    );

    sun.position.set(-4, 7, 6);

    s.add(sky, sun);


    // ─────────────────────────
    // OBJECT CREATION
    // ─────────────────────────

    function ball(

        g, x, y, z,

        w, h, l,

        color

    ) {

        const m = new T.Mesh(

            new T.SphereGeometry(
                1, 20, 16
            ),

            new T.MeshStandardMaterial({
                color
            })
        );

        m.position.set(x, y, z);

        m.scale.set(w, h, l);

        g.add(m);

        return m;
    }


    // ─────────────────────────
    // GROUND
    // ─────────────────────────

    ball(
        s,
        0, -1, 0,
        45, 1, 11,

        east
            ? 0x99bf92
            : 0xc7bd88
    );


    // ─────────────────────────
    // HILLS, TREES AND FLOWERS
    // ─────────────────────────

    for (const side of [-1, 1]) {

        // Rolling hills

        ball(
            s,
            side * 6, -0.4, -7,
            8, 2, 4,
            0x84ab79
        );


        // Olive trees

        for (let x = 5; x < 15; x += 3) {

            ball(
                s,
                side * x, 1, -2,
                0.28, 1.5, 0.3,
                0x855638
            );

            ball(
                s,
                side * x, 2.6, -2,
                1.5, 1.6, 1.3,
                0x558c68
            );

            ball(
                s,
                side * x - 0.65,
                2.3, -2,
                1.1, 1.1, 1,
                0x79ad73
            );

            ball(
                s,
                side * x + 0.65,
                2.3, -2,
                1.1, 1.1, 1,
                0x69a36a
            );
        }


        // Garden flowers

        for (let j = 0; j < 25; j++) {

            ball(

                s,

                side * (1 + j * 0.29),

                0.06,

                1 + Math.sin(j * 5),

                0.1, 0.1, 0.1,

                j % 2
                    ? 0xffdb78
                    : 0xffe5ef
            );
        }
    }


    // ═══════════════════════════════
    // THE TOMB
    // ═══════════════════════════════

    const cave = ball(

        s,

        0, 0.08, -2,

        2.48, 3, 1.45,

        0xad9982
    );


    // Dark entrance

    const opening = ball(

        s,

        0, 0.3, -0.85,

        1.21, 1.96, 0.36,

        0x362f35
    );


    // Large movable stone

    const stone = ball(

        s,

        0, 1.08, -0.22,

        1.36, 1.36, 0.38,

        0xd2c2a6
    );


    // Burial cloths

    const cloth = ball(

        s,

        0, 0.17, 0.12,

        0.77, 0.16, 0.42,

        0xfffaf0
    );


    // ─────────────────────────
    // JESUS
    // ─────────────────────────

    const jesus = createJesus();

    jesus.position.x = 3.25;

    s.add(jesus);


    // ═══════════════════════════════
    // CHARACTER BUILDER
    // ═══════════════════════════════

    function figure(x, color) {

        const g = new T.Group();

        s.add(g);

        g.position.x = x;


        // Clothing

        ball(
            g,
            0, 0.72, 0,
            0.54, 0.86, 0.45,
            color
        );


        // Head covering

        ball(
            g,
            0, 2, -0.12,
            0.86, 0.89, 0.73,
            color
        );


        // Face

        ball(
            g,
            0, 1.95, 0.12,
            0.68, 0.7, 0.63,
            0xba8054
        );


        for (const k of [-1, 1]) {

            // Eyes

            ball(
                g,
                k * 0.25, 2, 0.71,
                0.06, 0.1, 0.04,
                0x382221
            );


            // Eye highlights

            ball(
                g,
                k * 0.25 - 0.015,
                2.03, 0.75,
                0.017, 0.019, 0.012,
                0xffffff
            );


            // Blush

            ball(
                g,
                k * 0.41, 1.84, 0.63,
                0.08, 0.04, 0.03,
                0xe58b77
            );


            // Sleeves

            ball(
                g,
                k * 0.48, 0.93, 0.04,
                0.15, 0.36, 0.16,
                color
            );


            // Hands

            ball(
                g,
                k * 0.49, 0.59, 0.06,
                0.12, 0.14, 0.13,
                0xba8054
            );


            // Flowing hair

            ball(
                g,
                k * 0.59,
                1.66, 0.03,
                0.18, 0.57, 0.21,
                0x493124
            );
        }


        // Headband

        ball(
            g,
            0, 2.52, 0.24,
            0.71, 0.18, 0.52,
            color
        );


        // Mouth

        ball(
            g,
            0, 1.75, 0.74,
            0.09, 0.025, 0.025,
            0x73382b
        );

        return g;
    }


    // ─────────────────────────
    // MARTHA OR MARY MAGDALENE
    // ─────────────────────────

    const lead = figure(

        -3.25,

        east
            ? 0xbd6280
            : 0x537f51
    );


    // Mary of Bethany / Lazarus

    const guest = figure(
        0,
        0x9568a5
    );


    // ─────────────────────────
    // LAZARUS'S BURIAL WRAPPINGS
    // ─────────────────────────

    const wraps = new T.Group();

    guest.add(wraps);


    for (let j = 0; j < 7; j++) {

        ball(
            wraps,
            0,
            0.18 + j * 0.18,
            0,
            0.58, 0.17, 0.5,
            0xfff3da
        );
    }


    ball(
        wraps,
        0, 1.93, 0.5,
        0.72, 0.39, 0.36,
        0xfff3da
    );


    // ─────────────────────────
    // CHARACTER NAME TAGS
    // ─────────────────────────

    const tags = [

        lead,
        guest,
        jesus

    ].map(() => {

        const t = document.createElement("span");

        t.className = "character-label";

        t.style.background = "#fff5df";

        d.append(t);

        return t;
    });


    // ═══════════════════════════════
    // STORY-BASED VISUAL CHANGES
    // ═══════════════════════════════

    let target;


  // TWO ANGELS AT THE EMPTY TOMB

const angels = east ? [-1, 1].map(side => {

    const angel = figure(
        side * 1.05,
        0xfffdf4
    );

    angel.position.z = 0.42;

    angel.rotation.y = -side * 0.22;

    angel.scale.setScalar(0.73);


    // White wings

    for (const k of [-1, 1]) {

        const wing = ball(

            angel,

            k * 0.72, 1.15, -0.24,

            0.33, 0.78, 0.17,

            0xfffaff
        );

        wing.rotation.z = -k * 0.55;


        // Folded robes

        ball(

            angel,

            k * 0.21, 0.36, 0.39,

            0.24, 0.24, 0.43,

            0xfffdf4
        );
    }


    // Golden halo

    const halo = new T.Mesh(

        new T.TorusGeometry(
            0.49, 0.048, 10, 40
        ),

        new T.MeshBasicMaterial({
            color: 0xffda66
        })
    );

    halo.rotation.x = Math.PI / 2;

    halo.position.y = 3.06;

    angel.add(halo);

    return angel;

}) : [];


// UPDATE STORY VISUALS

draw = who => {

    angels.forEach(angel => {

        angel.visible = i === 4 || i === 5;

    });

        // Recognition moment

        const dawn = east && i >= 9;


        // Change the sky

        s.background = new T.Color(

            east

                ? (
                    dawn
                    ? 0xffd49c
                    : 0x8587b1
                )

                : 0xbdd9dc
        );


        // Warm lighting after recognition

        sun.intensity =
            east && !dawn ? 0.65 : 2;


        // Move the stone

        stone.position.x =
            east || i >= 10 ? 2 : 0;

        stone.position.z =
            east || i >= 10 ? -1.7 : -0.22;


        // Burial cloth visibility

        cloth.visible = east && i < 6;


        // Mary of Bethany or Lazarus appears

        guest.visible =

            !east && (i === 5 || i >= 12);


        // Remove burial wrappings

        wraps.visible =
            i === 12 || i === 13;


        // Jesus appears in the garden

        jesus.visible =

            !east || (i >= 6 && i < 11);


        // Character names during story

        const names = [

            M,

            i === 5
                ? "Mary of Bethany"
                : "Lazarus",

            east && !dawn
                ? "Stranger"
                : J
        ];


        // Highlight current speaker

        [lead, guest, jesus].forEach((g, n) => {

            g.scale.setScalar(

                who === names[n] ? 1.06 : 1
            );
        });


        r.render(s, c);


        // Position the character labels

        [lead, guest, jesus].forEach((g, n) => {

            const t = tags[n];

            const p = new T.Vector3(

                g.position.x,

                3.15,

                0

            ).project(c);


            t.hidden = !g.visible;

            t.textContent = names[n];

            t.classList.toggle(

                "speaking",

                who === names[n]
            );


            t.style.left =
                (1 + p.x) * 50 + "%";

            t.style.top =
                (1 - p.y) * 50 + "%";


            t.style.background =

                n === 0

                ? (
                    east
                    ? "#f6bdce"
                    : "#b7dfa5"
                )

                : n === 1

                ? "#d9b9ed"

                : "#f3b58d";
        });


        // ─────────────────────────
        // CLICKABLE STORY OBJECTS
        // ─────────────────────────

        target =

            !story[i]

            ? null

            : east

            ? [

                opening,
                lead,
                cloth,
                lead,
                lead,
                lead,
                lead,
                jesus,
                jesus,
                jesus,
                lead,
                lead

            ][i]

            : [

                jesus,
                lead,
                jesus,
                lead,
                lead,
                jesus,
                cave,
                lead,
                jesus,
                stone,
                jesus,
                opening,
                jesus,
                guest

            ][i];
    };


    // ═══════════════════════════════
    // RESPONSIVE CAMERA
    // ═══════════════════════════════

    function resize() {

        const w = window.innerWidth;

        const h = window.innerHeight;

        const H = Math.max(

            10,

            11 * h / w
        );


        c.left = -H * w / h / 2;

        c.right = -c.left;

        c.top = 0.42 * H;

        c.bottom = -0.58 * H;


        c.updateProjectionMatrix();

        r.setSize(w, h, false);

        draw(
            q(".cana-name").textContent
        );
    }


    // ─────────────────────────
    // CLICK DETECTION
    // ─────────────────────────

    const ray = new T.Raycaster();

    function hit(e) {

        const b = cv.getBoundingClientRect();

        ray.setFromCamera(

            {
                x: 2 * (e.clientX - b.left)
                    / b.width - 1,

                y: 1 - 2 * (e.clientY - b.top)
                    / b.height
            },

            c
        );

        return target &&

            ray.intersectObject(
                target,
                true
            ).length;
    }


    cv.onclick = e => {

        if (hit(e)) {

            q("div button").click();
        }
    };


    cv.onpointermove = e => {

        cv.style.cursor = hit(e)

            ? "pointer"

            : "default";
    };


    resize();

    window.addEventListener("resize", resize);


    // ─────────────────────────
    // CLEANUP
    // ─────────────────────────

    d.addEventListener("close", () => {

        window.removeEventListener(
            "resize",
            resize
        );

        s.traverse(m => {

            m.geometry?.dispose();

            m.material?.dispose();
        });

        r.dispose();
    });
}

})();

// ══════════════════════════════════════
// FINAL JOURNEY JOURNAL
// ══════════════════════════════════════

;(() => {

    const button =
        document.getElementById("map-journal");


    // Existing saved reflections

    const keys = [

        "canaNote",
        "samNote",
        "bethanyNote",
        "jerusalemNote"
    ];


    // Collectible souvenirs

    const gifts = [

        "🏺 Stone jar",
        "💧 Living water",
        "🌿 Olive branch",
        "🌸 Garden flower"
    ];


    // ─────────────────────────
    // READ SAVED PROGRESS
    // ─────────────────────────

    function read() {

        return keys.map(k => {

            try {

                return localStorage.getItem(k);

            } catch {

                return null;
            }
        });
    }


    // ─────────────────────────
    // UPDATE JOURNAL COUNTER
    // ─────────────────────────

    function count() {

        button.textContent =

            "My Journal · " +

            read().filter(Boolean).length +

            "/4";
    }

    count();


    new MutationObserver(count).observe(

        worldMap,

        {
            attributes: true,
            attributeFilter: ["hidden"]
        }
    );

    window.addEventListener("storage", count);


    // ═══════════════════════════════
    // CREATE THE JOURNAL
    // ═══════════════════════════════

    const book = document.createElement("dialog");

    book.id = "journeyBook";

    book.setAttribute(

        "aria-label",

        "My journey through John"
    );

    document.body.append(book);


    // ═══════════════════════════════
    // JOURNAL STYLING
    // ═══════════════════════════════

    const css = document.createElement("style");

    css.textContent = `

        #journeyBook {

            width: min(720px, 94vw);

            max-height: 88dvh;

            overflow: auto;

            padding: clamp(16px, 4vw, 36px);

            background: #fff9e9;

            text-align: left;

            border-radius: 35px;

            border: 5px solid #fffef6;

            color: #684a35;
        }


        #journeyBook::backdrop {

            background: #354b4770;

            backdrop-filter: blur(6px);
        }


        #journeyBook h2 {

            font-family: 'Fredoka', sans-serif;

            font-size: 32px;

            text-align: center;

            color: #714e39;
        }


        #journeyBook p {

            font: 17px/1.55 Nunito, sans-serif;

            margin: 12px 0;
        }


        #journeyBook details {

            background: #fffef8;

            border-radius: 18px;

            margin: 12px 0;

            padding: 16px;

            border-left: 8px solid #d6ad74;

            box-shadow: 0 3px 0 #eadbbd;
        }


        #journeyBook summary {

            cursor: pointer;

            font-size: 19px;

            font-weight: 600;
        }


        #journeyBook summary:hover {

            color: #a66a40;
        }


        #journeyBook progress {

            width: 100%;

            height: 22px;

            margin-top: 8px;

            accent-color: #55865f;
        }


        #journeyBook button {

            font-size: 17px;

            padding: 9px 20px;

            width: auto;

            min-width: 130px;
        }


        #journeyBook .shelf {

            display: grid;

            grid-template-columns:
                repeat(auto-fit, minmax(114px, 1fr));

            gap: 8px;

            margin: 14px 0 24px;
        }


        #journeyBook .shelf div {

            text-align: center;

            padding: 12px 4px;

            border-radius: 15px;

            font-size: 16px;

            font-weight: 500;

            border: 3px solid white;

            box-shadow: 0 4px 0 #d8c5a5;
        }


        #journeyBook footer details {

            background: #fff1cc;

            border-left-color: #e4ad49;
        }


        #journeyBook small {

            display: block;

            text-align: center;

            color: #896e54;

            margin-top: 22px;

            font-size: 13px;
        }
    `;

    document.head.append(css);


    // ═══════════════════════════════
    // OPEN THE JOURNAL
    // ═══════════════════════════════

    button.addEventListener("click", e => {

        // Replace the previous journal interface

        e.stopImmediatePropagation();


        const notes = read();

        const n = notes.filter(Boolean).length;


        book.innerHTML = `

            <h2>My Journey Through John</h2>

            <button>← Map</button>


            <strong>

                ${n} of 4 reflections collected

            </strong>


            <progress

                value="${n}"

                max="4"

                aria-label="Reflections collected">

            </progress>


            <div class="shelf"></div>


            <main></main>


            <footer></footer>


            <details>

                <summary>
                    📚 Sources & Credits
                </summary>

                <p>

                    <strong>Primary text</strong>

                    <br><br>

                    The Gospel according to John.
                    New Revised Standard Version,
                    in <em>The New Oxford Annotated
                    Bible with Apocrypha</em>.

                </p>

                <p>

                    John 2:1–11 — The Wedding at Cana

                    <br>

                    John 4:4–42 — The Samaritan Woman

                    <br>

                    John 11:17–44 — Martha and Lazarus

                    <br>

                    John 20:1–18 — The Empty Tomb

                    <br>

                    John 20:30–31 — The Purpose of the Gospel

                </p>


                <p>

                    <strong>Further reading</strong>

                    <br><br>

                    Johnson, Luke Timothy.

                    <em>
                        The Writings of the New Testament:
                        An Interpretation.
                    </em>

                </p>


                <p>

                    <strong>Creative project</strong>

                    <br><br>

                    Along the Journey

                    <br>

                    Created by Dani Pham

                </p>


                <p>

                    The dialogue in this interactive
                    experience is adapted from the
                    Gospel of John. Character appearances,
                    emotional reactions, environmental
                    details and collectible objects are
                    creative interpretations.

                </p>


                <p>

                    The map follows the narrative order
                    of the selected passages and is
                    not geographically to scale.

                </p>


                <p>

                    Built with Three.js, Fredoka and Nunito.
                    Coding and drafting assistance from ChatGPT.

                </p>

            </details>


            <small>

                Progress is saved in this browser
                on this device.

            </small>

        `;


        // Return to map

        book.querySelector("button").onclick = () => {

            book.close();
        };


        // ═══════════════════════════
        // COLLECTIBLE SOUVENIRS
        // ═══════════════════════════

        chapters.forEach((c, i) => {

            const tile = document.createElement("div");


            tile.style.background =

                notes[i]

                ? c.color

                : "#eee4cf";


            tile.textContent =

                notes[i]

                ? gifts[i]

                : "◇ " + c.location;


            book.querySelector(".shelf")
                .append(tile);


            // ─────────────────────────
            // INDIVIDUAL JOURNAL PAGES
            // ─────────────────────────

            const page =
                document.createElement("details");

            page.style.borderColor = c.color;


            page.innerHTML = `

                <summary>

                    ${notes[i] ? "✓ " : "◇ "}

                    ${c.location}

                    ·

                    ${c.reference}

                </summary>


                <p>

                    <strong>

                        ${c.question}

                    </strong>

                </p>


                <p></p>


                <button>

                    ${notes[i] ? "Revisit" : "Visit"}

                    ${c.location}

                </button>
            `;


            // Display collected reflection

            page.querySelectorAll("p")[1]
                .textContent =

                notes[i] ||

                "Answer the chapter reflection to collect this souvenir.";


            // Revisit chapter

            page.querySelector("button")
                .onclick = () => {

                    book.close();

                    showChapterPreview(c);
                };


            book.querySelector("main")
                .append(page);
        });


        // ═══════════════════════════════
        // FINAL THEOLOGICAL REFLECTION
        // ═══════════════════════════════

        book.querySelector("footer").innerHTML =

            n < 4

            ? `

                <details>

                    <summary>
                        🔒 Final Interpretation
                    </summary>

                    <p>

                        Complete all four reflections
                        to discover how these encounters
                        connect to one another.

                    </p>

                    <p>

                        ${4 - n} encounters remaining.

                    </p>

                </details>

            `

            : `

                <details open>

                    <summary>

                        ✨ How does belief begin?

                    </summary>


                    <p>

                        At Cana, the steward tastes the wine,
                        the servants know where it came from,
                        and the disciples believe (2:9–11).

                        John gives each group a different
                        part of the story. I wonder which
                        group I would have joined if I had
                        been there.

                    </p>


                    <p>

                        Martha changes how I read Cana.

                        The disciples believe after a sign,
                        but Martha calls Jesus the Messiah
                        while her brother is still in the
                        tomb (11:27).

                        She later worries about opening it
                        (11:39). Her trust leaves room for
                        grief and practical questions.

                    </p>


                    <p>

                        In the garden, Mary Magdalene sees
                        Jesus before she recognizes him.

                        Hearing her name changes what she
                        sees (20:14–16).

                        She goes to the disciples with news
                        of her encounter (20:18).

                        The Samaritan woman also invites
                        others into her experience, but she
                        does it with a question (4:29).

                    </p>


                    <p>

                        <strong>
                            Whose testimony counts?
                        </strong>

                    </p>


                    <p>

                        John credits the woman's words with
                        bringing many Samaritans to belief
                        (4:39).

                        When they later speak from their
                        own experience (4:42), her role
                        still matters.

                        Her question made their encounter
                        possible.

                    </p>


                    <p>

                        John says these signs were written
                        so readers might believe (20:30–31).

                        That puts us in the villagers'
                        position.

                        Our own encounter with the story
                        begins by deciding how to listen
                        to someone else.

                    </p>


                    <p style="
                        text-align:center;
                        font-weight:800;
                        color:#956534;
                        margin-top:25px;
                    ">

                        Your journey is complete. 🌿

                    </p>

                </details>

            `;


        book.showModal();

        book.scrollTop = 0;

    }, true);

})();

// ══════════════════════════════════════
// FINAL GAME POLISH
// ══════════════════════════════════════

;(() => {

const $ = s => document.querySelector(s);


// ─────────────────────────
// VISUAL IMPROVEMENTS
// ─────────────────────────

const css = document.createElement("style");

css.textContent = `

    #journeyTools {

        position: fixed;

        right: 14px;
        bottom: 12px;

        z-index: 100;

        display: flex;

        gap: 8px;
    }


    #journeyTools button,
    .chapterSound {

        width: auto;

        margin: 0;

        padding: 8px 14px;

        font-size: 15px;

        background: #fff8e7;

        box-shadow: 0 3px #af8358;
    }


    .chapterSound {

        position: absolute;

        right: 12px;
        top: 24px;

        z-index: 12;
    }


    #world-map {

        padding-bottom: 60px;
    }


    /* Completed destinations */

    .destination.done .location-number {

        background: #366a53;

        color: white;

        border-color: white;
    }


    /* Completion screen */

    #finishBook {

        max-height: 90dvh;

        overflow: auto;

        background: linear-gradient(
            #e2f5e5,
            #fff9e8 45%
        );
    }


    #finishBook button {

        max-width: 100%;

        font-size: 18px;
    }


    @media (max-width: 650px) {

        .chapterSound {

            top: 76px;

            font-size: 13px;

            padding: 6px;
        }
    }


    /* Smooth transitions */

    @media (prefers-reduced-motion: no-preference) {

        dialog[open]:not(.cana-fullscreen),
        .cana-bubble {

            animation: softOpen 0.25s ease-out;
        }

        @keyframes softOpen {

            from {

                opacity: 0;

                translate: 0 8px;
            }

            to {

                opacity: 1;

                translate: 0 0;
            }
        }
    }
`;

document.head.append(css);


// ══════════════════════════════════════
// SOUND AND ENDING BUTTONS
// ══════════════════════════════════════

const tools = document.createElement("aside");

tools.id = "journeyTools";

tools.innerHTML = `

    <button hidden>
        ✦ Ending
    </button>

    <button class="soundKey"></button>

`;

document.body.append(tools);


// ══════════════════════════════════════
// FINAL COMPLETION SCREEN
// ══════════════════════════════════════

const end = document.createElement("dialog");

end.id = "finishBook";

end.setAttribute(

    "aria-label",

    "Journey complete"
);

end.innerHTML = `

    <small>

        FOUR ENCOUNTERS · JOHN 20:30–31

    </small>


    <p style="font-size:32px">

        🏺　💧　🌿　🌸

    </p>


    <h2>

        Your journey is complete

    </h2>


    <p>

        In Cana, the servants knew where
        the wine came from.

        In Samaria, a woman invited her
        neighbors to see for themselves.

        Martha trusted before the stone moved.

        Mary recognized a voice in the garden.

    </p>


    <p>

        <b>

            Which person would you have
            listened to first?

        </b>

    </p>


    <button>

        Read the final reflection

    </button>


    <button class="about-button">

        Return to map

    </button>
`;

document.body.append(end);


// Open completed journal

end.querySelector("button").onclick = () => {

    end.close();

    $("#map-journal").click();

    $("#journeyBook footer")?.scrollIntoView({

        block: "start"
    });
};


// Return to map

end.lastElementChild.onclick = () => {

    end.close();
};


// ══════════════════════════════════════
// ORIGINAL BACKGROUND MUSIC
// ══════════════════════════════════════

let audio;

let on = false;

let timer;

let beat = 0;


// ─────────────────────────
// CREATE A MUSICAL NOTE
// ─────────────────────────

function tone(

    hz,

    volume,

    length,

    delay = 0

) {

    if (!on || document.hidden) return;

    const t = audio.currentTime + delay;


    const wave = audio.createOscillator();

    const gain = audio.createGain();


    wave.frequency.value = hz;


    // Gentle attack

    gain.gain.setValueAtTime(0, t);


    gain.gain.linearRampToValueAtTime(

        volume,

        t + 0.025
    );


    // Soft fading sound

    gain.gain.exponentialRampToValueAtTime(

        0.0001,

        t + length
    );


    wave.connect(gain).connect(
        audio.destination
    );


    wave.start(t);

    wave.stop(t + length + 0.02);
}


// ─────────────────────────
// RELAXING MELODY
// ─────────────────────────

function play() {

    const k = beat++ % 16;

    const note = [

        0, 4, 7, 11,

        9, 7, 4, null,

        2, 5, 9, 7,

        4, 2, 0, null

    ][k];


    if (note !== null) {

        tone(

            329.63 * 2 ** (note / 12),

            0.035,

            1.35
        );
    }


    // Soft lower accompaniment

    if (k % 4 === 0) {

        tone(

            [
                164.81,
                130.81,
                146.83,
                123.47

            ][k / 4],

            0.03,

            2
        );
    }
}


// ─────────────────────────
// SOUND TOGGLE
// ─────────────────────────

function label(b) {

    b.textContent = on

        ? "♫ Sound on"

        : "♪ Sound off";


    b.setAttribute(

        "aria-pressed",

        String(on)
    );
}

label($(".soundKey"));


// ─────────────────────────
// BUTTON SOUND EFFECTS
// ─────────────────────────

document.addEventListener("click", e => {

    const b = e.target.closest("button");

    if (!b) return;


    if (!b.matches(".soundKey")) {

        return tone(

            740,

            0.023,

            0.13
        );
    }


    clearInterval(timer);


    if (on) {

        on = false;

        audio.close();

        audio = null;

    } else {

        try {

            audio = new AudioContext();

            audio.resume();

            on = true;

            play();

            timer = setInterval(
                play,
                620
            );

        } catch {

            b.textContent = "Audio unavailable";

            return;
        }
    }


    document.querySelectorAll(".soundKey")
        .forEach(label);

}, true);


// ══════════════════════════════════════
// SOUND BUTTON INSIDE EACH CHAPTER
// ══════════════════════════════════════

new MutationObserver(() => {

    const d = $("dialog.cana-fullscreen[open]");

    if (!d || d.querySelector(".chapterSound")) {

        return;
    }


    const b = document.createElement("button");

    b.className = "chapterSound soundKey";

    label(b);

    d.append(b);

}).observe(

    document.body,

    {
        childList: true,
        subtree: true
    }
);


// ══════════════════════════════════════
// TRACK COMPLETED CHAPTERS
// ══════════════════════════════════════

const keys = [

    "canaNote",

    "samNote",

    "bethanyNote",

    "jerusalemNote"
];


let celebrated = false;


function check() {

    if (worldMap.hidden) return;


    try {

        const done = keys.map(

            k => !!localStorage.getItem(k)
        );


        // Add completed checkmarks

        document.querySelectorAll(".destination")

        .forEach((b, i) => {

            b.classList.toggle(

                "done",

                done[i]
            );


            b.querySelector(".location-number")
                .textContent =

                done[i]

                ? "✓"

                : chapters[i].number;
        });


        // Unlock ending

        tools.firstElementChild.hidden =

            !done.every(Boolean);


        // Automatically show ending once

        if (

            !tools.firstElementChild.hidden &&

            !celebrated &&

            !localStorage.getItem("journeyShown")

        ) {

            celebrated = true;

            tools.firstElementChild.click();

            localStorage.setItem(

                "journeyShown",

                "yes"
            );
        }

    } catch {}
}


// ─────────────────────────
// COMPLETION MUSIC
// ─────────────────────────

tools.firstElementChild.onclick = () => {

    end.showModal();


    // Gentle victory chime

    [
        523,
        659,
        784,
        1047

    ].forEach((n, i) => {

        tone(

            n,

            0.055,

            1.2,

            i * 0.18
        );
    });
};


// ─────────────────────────
// CHECK PROGRESS ON MAP RETURN
// ─────────────────────────

new MutationObserver(() => {

    tools.firstElementChild.hidden = true;

    check();

}).observe(

    worldMap,

    {
        attributes: true,

        attributeFilter: ["hidden"]
    }
);
// ─────────────────────────
// AUTOMATIC BACKGROUND MUSIC
// ─────────────────────────

let musicStarted = false;

let savedMute = false;

try {

    savedMute =
        localStorage.getItem("journeyMuted") === "true";

} catch {}


// Start music on first interaction

function startMusic(event) {

    if (musicStarted) return;

    musicStarted = true;

    // Respect the sound button itself

    if (event.target.closest?.(".soundKey")) return;

    // Respect previous mute preference

    if (savedMute) return;

    if (!on) {

        $(".soundKey").click();
    }
}


// Detect the first interaction

document.addEventListener(

    "pointerdown",

    startMusic,

    { once: true, capture: true }
);

document.addEventListener(

    "keydown",

    startMusic,

    { once: true, capture: true }
);


// Remember mute preference

document.addEventListener("click", event => {

    if (event.target.closest(".soundKey")) {

        try {

            localStorage.setItem(

                "journeyMuted",

                String(!on)
            );

        } catch {}
    }
});
})();