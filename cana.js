// ─────────────────────────
// CHAPTER 1
// THE WEDDING AT CANA
// John 2:1–11
// ─────────────────────────

window.canaScene = function () {

    const box = document.createElement("dialog");
    box.classList.add("cana-fullscreen");

    box.style.width = "min(620px,94vw)";
    box.style.maxHeight = "90dvh";
    box.style.padding = "24px";

    box.setAttribute(
        "aria-label",
        "The wedding at Cana"
    );

    document.body.append(box);

    document.body.classList.add("talking");

    // Return to the world map

    box.onclose = () => {

        box.remove();

        showWorldMap();
    };


    // ─────────────────────────
    // CHAPTER DIALOGUE SYSTEM
    // ─────────────────────────

    // ─────────────────────────
// FULL SCREEN DIALOGUE
// ─────────────────────────

function say(name, words, choices) {

    // Individual character colors

    const nameColors = {

        "Mary": "#a8dff5",

        "Jesus": "#f3b58d",

        "Servant": "#b7dfa5",

        "Steward": "#d9b9ed",

        "Narrator": "#ffd88c",

        "Your reflection": "#f6bdce",

        "Reading the sign": "#ffdc98"
    };

    const color =
        nameColors[name] || "#ffca85";


    // Build the dialogue interface

    box.innerHTML = `

        <header class="cana-title">

            <h2>The Wedding at Cana</h2>

            <span>John 2:1–11</span>

        </header>


        <button class="cana-map-button">

            ← Map

        </button>


        <section class="cana-dialogue">

            <article class="cana-bubble">

                <span
                    class="cana-name"
                    style="background:${color}">

                    ${name}

                </span>


                <p aria-live="polite">

                    ${words}

                </p>


                <small class="cana-credit">

                    ${
                        name === "Reading the sign"
                        ? "Interpretation · John 2:9–11"
                        : name === "Your reflection"
                        ? "Your response"
                        : "Adapted dialogue · John 2"
                    }

                </small>

            </article>


            <div class="cana-choices"></div>

        </section>
    `;


    // Return to map

    box.querySelector(".cana-map-button")
        .onclick = () => {

            box.close();
        };


    // Create the response buttons

    const row =
        box.querySelector(".cana-choices");

    for (const [label, action] of choices) {

        const b = document.createElement("button");

        b.textContent = label;

        b.onclick = () => action(b);

        row.append(b);
    }

    row.firstChild?.focus({
        preventScroll: true
    });

    box.scrollTop = 0;
}

    // ─────────────────────────
    // SCENE 1
    // THE WINE RUNS OUT
    // ─────────────────────────

    function start() {

        say(

            "Servant",

            "I’ve tipped the last pitcher upside down. Nothing! The guests are still here. Who should I tell?",

            [
                ["Talk to Mary", mary]
            ]
        );
    }


    // ─────────────────────────
    // SCENE 2
    // MARY AND JESUS
    // ─────────────────────────

    function mary() {

        say(

            "Mary",

            "Jesus, they’ve run out of wine.",

            [

                ["Listen to Jesus", () => say(

                    "Jesus",

                    "My hour hasn’t come yet.",

                    [

                        ["Turn to Mary", () => say(

                            "Mary",

                            "Do whatever he tells you.",

                            [
                                ["Listen to Jesus", fill]
                            ]
                        )]
                    ]
                )]
            ]
        );
    }


    // ─────────────────────────
    // SCENE 3
    // FILL THE SIX STONE JARS
    // ─────────────────────────

    function fill() {

        let count = 0;

        say(

            "Jesus",

            "Fill these six stone jars with water. They’re used for Jewish purification rites. · 0/6",

            Array.from({length:6}, (_, i) => [

                "🏺 " + (i + 1),

                b => {

                    // Prevent filling a jar twice

                    b.disabled = true;

                    b.style.background = "#a8dff5";

                    b.textContent = "💧 " + (i + 1);

                    count++;

                    // Update progress

                    box.querySelector("p").textContent =
                        count + "/6 jars filled to the brim.";


                    // Once all jars are full

                    if (count === 6) {

                        say(

                            "Jesus",

                            "Now draw some out and take it to the steward.",

                            [
                                ["Draw a sample", () => say(

    "Servant",

    "I’ll take this to the steward.",

    [
        ["Bring him a cup", taste]
    ]
)]
                            ]
                        );
                    }
                }
            ])
        );
    }


    // ─────────────────────────
    // SCENE 4
    // WATER BECOMES WINE
    // ─────────────────────────

// THE MIRACLE AND DIFFERENT PERSPECTIVES

function taste() {

    const seen = new Set();

    const lines = {

        Steward:
            "What wonderful wine! Why did the bridegroom save the best until now? I have no idea where it came from. (John 2:9–10)",

        Servant:
            "I filled those jars with water. I know where we drew that cup from. (John 2:7–9)",

        Disciples:
            "We saw his glory in this sign and believed in him. (John 2:11)"
    };


    function hear(name) {

        seen.add(name);

        const options = [];


        // Explore the servant's perspective

        if (!seen.has("Servant")) {

            options.push([

                "Ask the servant",

                () => hear("Servant")
            ]);
        }


        // Explore the disciples' perspective

        if (!seen.has("Disciples")) {

            options.push([

                "Hear the disciples",

                () => hear("Disciples")
            ]);
        }


        // Unlock reflection

        if (seen.size === 3) {

            options.push([

                "Reflect",

                reflect
            ]);
        }


        say(name, lines[name], options);


        // Perspective progress

        box.querySelector(".cana-credit")
            .textContent =

            seen.size +
            "/3 perspectives · Imagined dialogue and reactions";


        // Character reactions

        const style = document.createElement("style");

        style.textContent = `

            .cana-fullscreen
            .character-label:nth-last-of-type(4)::after {
                content: " ☺";
            }

            .cana-fullscreen
            .character-label:nth-last-of-type(2)::after {
                content: " 😮";
            }

            .cana-fullscreen
            .character-label:last-of-type::after {
                content: " ✨";
            }
        `;

        box.append(style);
    }


    // Begin with the steward

    hear("Steward");
}

    function reflect() {

        const answers = [

            "Tasting the wine",

            "Knowing where it came from",

            "Recognizing a sign"
        ];

        say(

            "Your reflection",

            "Which part of the story best explains what it means to believe? Choose the detail that stands out to you.",

            answers.map(answer => [

                answer,

                () => {

                    const note =

                        "You chose “" + answer + ".” " +

                        "The steward can judge the wine, the servants know its source, and John says the disciples believe. " +

                        "I think John separates these perspectives to show that recognizing what a sign reveals about Jesus takes more than experiencing its effects. " +

                        "John 2:9–11.";


                    // Save reflection to journal

                    try {

                        localStorage.setItem(
                            "canaNote",
                            note
                        );

                    } catch {}


                    // Reveal interpretation

                    say(

                        "Reading the sign",

                        note,

                        [
                            ["Play again", start]
                        ]
                    );
                }
            ])
        );
    }


    // ─────────────────────────
    // START THE CHAPTER
    // ─────────────────────────

    start();

    box.showModal();
    wedding(box);
};


// ─────────────────────────
// SAVE TO THE JOURNAL
// ─────────────────────────

document.getElementById("map-journal")
    .addEventListener("click", () => {

        try {

            const note =
                localStorage.getItem("canaNote");

            if (note) {

                const entry =
                    document.createElement("p");

                entry.textContent = "Cana · " + note;

                chapterPreview
                    .querySelector("div")
                    .append(entry);
            }

        } catch {}
    });

    // ─────────────────────────
// 3D WEDDING COURTYARD
// ─────────────────────────

async function wedding(box) {

    const T = await import(
        "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"
    );

    const { createJesus } = await import(
        "./characters.js"
    );

    if (!box.open) return;


    // ─────────────────────────
    // SCENE AND CAMERA
    // ─────────────────────────
const scene = new T.Scene();
 const camera = new T.OrthographicCamera(
    -10, 10, 6, -6, 0.1, 100
);

camera.position.set(0, 9, 16);

camera.lookAt(0, 1, 0);

    const renderer = new T.WebGLRenderer({
        antialias: true
    });

    renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

function resizeWedding() {

    const width = window.innerWidth;

    const height = window.innerHeight;

    const aspect = width / height;

    // Keep the entire wedding visible

    const viewHeight = Math.max(
        11,
        13 / aspect
    );

    const viewWidth = viewHeight * aspect;

    // Position the wedding above dialogue

    const shift = viewHeight * 0.075;

    camera.left = -viewWidth / 2;

    camera.right = viewWidth / 2;

    camera.top = viewHeight / 2 - shift;

    camera.bottom = -viewHeight / 2 - shift;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height, false);

    renderer.render(scene, camera);
}

resizeWedding();

window.addEventListener(
    "resize",
    resizeWedding
);

box.addEventListener("close", () => {

    window.removeEventListener(
        "resize",
        resizeWedding
    );

}, { once: true });

    const canvas = renderer.domElement;

    canvas.style.cssText = `
        width:100%;
        display:block;
        border-radius:22px;
        margin-bottom:10px;
    `;

    box.style.width = "min(780px,96vw)";

    box.style.padding = "14px";

    scene.background = new T.Color(0xffdfac);


    // ─────────────────────────
    // WARM LIGHTING
    // ─────────────────────────

    scene.add(
        new T.HemisphereLight(
            0xfffaff,
            0xffdfbd,
            1.8
        )
    );

    const sun = new T.DirectionalLight(
        0xffedd3,
        2
    );

    sun.position.set(-4, 8, 5);

    scene.add(sun);


    // ─────────────────────────
    // OBJECT CREATION TOOL
    // ─────────────────────────

    function part(
        parent,
        x, y, z,
        w, h, d,
        color,
        shape
    ) {

        const m = new T.Mesh(

            shape || new T.SphereGeometry(
                1, 18, 14
            ),

            new T.MeshStandardMaterial({
                color: color
            })
        );

        m.position.set(x, y, z);

        m.scale.set(w, h, d);

        parent.add(m);

        return m;
    }

    const cube = new T.BoxGeometry();

    const wood = 0x985535;


    // ─────────────────────────
    // COURTYARD FLOOR
    // ─────────────────────────

    part(
        scene,
        0, -0.15, 0,
        80, 0.3, 80,
        0xeec285,
        cube
    );


    // ─────────────────────────
    // SANDSTONE WALLS
    // ─────────────────────────

    part(
        scene,
        0, 2, -4,
        80, 12, 0.3,
        0xe5aa71,
        cube
    );


    // ─────────────────────────
    // ARCHED DOORWAYS
    // ─────────────────────────

    for (let x = -24; x <= 24; x += 3) {

        part(
            scene,
            x, 1, -3.8,
            1.55, 2, 0.15,
            0x975943,
            cube
        );

        part(
            scene,
            x, 2, -3.8,
            0.78, 0.78, 0.1,
            0x975943
        );

        part(
            scene,
            x + 1.5, 1.7, -3.5,
            0.36, 3.4, 0.48,
            0xffdda4,
            cube
        );
    }


    // ─────────────────────────
    // WEDDING FLOWER GARLANDS
    // ─────────────────────────

for (let i = 0; i <= 200; i++) {

    const x = i / 5 - 20;

        const y =
            3.32 -
            0.47 * Math.abs(
                Math.sin(x * 0.85)
            );

        // Leaves

        part(
            scene,
            x, y, -1.5,
            0.18, 0.11, 0.12,
            0x538453
        );

        // Flowers

        if (i % 3 === 0) {

            part(
                scene,
                x, y - 0.11, -1.35,
                0.13, 0.13, 0.13,
                i % 2 ? 0xff8791 : 0xffeb95
            );
        }
    }


    // ─────────────────────────
    // WEDDING TABLES
    // ─────────────────────────

    for (const x of [-4.9, 4.9]) {

        // Wooden table

        part(
            scene,
            x, 0.44, 2,
            1.7, 0.86, 1.4,
            wood,
            cube
        );

        // Red tablecloth

        part(
            scene,
            x, 0.92, 2,
            1.8, 0.14, 1.5,
            0xb74448,
            cube
        );

        // Bread

        part(
            scene,
            x, 1.16, 2,
            0.52, 0.19, 0.32,
            0xf4b452
        );

        // Grapes

        for (let j = 0; j < 9; j++) {

            part(
                scene,

                x + 0.28 + j % 3 * 0.13,

                1.1 + Math.floor(j / 3) * 0.11,

                2.4,

                0.1, 0.1, 0.1,

                0x703e78
            );
        }
    }


    // ─────────────────────────
    // CHARACTER COLLECTION
    // ─────────────────────────

    const actors = [];

    const jars = [];

    const water = [];


    // ─────────────────────────
    // CREATE FOUR CHARACTERS
    // ─────────────────────────

    for (let i = 0; i < 4; i++) {

        const a = i === 1
            ? createJesus()
            : new T.Group();

        const x = (i - 1.5) * 2.45;

        a.position.set(x, 0, -0.8);

        scene.add(a);

        actors.push(a);

        // Character shadow

        part(
            scene,
            x, 0.01, -0.8,
            0.82, 0.02, 0.48,
            0xc29061
        );

        // Jesus already has his own model

        if (i === 1) continue;


        // Clothing colors

        const cloth = [

            0x538db5, // Mary
            0,
            0x68a184, // Servant
            0x975899  // Steward

        ][i];


        // Skin colors

        const skin = [

            0xbd7953,
            0,
            0x975936,
            0xd29767

        ][i];


        // ─────────────────────────
        // ROBE
        // ─────────────────────────

        part(
            a,
            0, 0.65, 0,
            1, 1, 1,
            cloth,

            new T.CylinderGeometry(
                0.32,
                0.52,
                1.3,
                24
            )
        );


        // ─────────────────────────
        // HAIR OR HEAD COVERING
        // ─────────────────────────

        part(
            a,
            0, 1.94, -0.15,
            0.83, 0.85, 0.7,

            i === 0 ? cloth : 0x472920
        );


        // ─────────────────────────
        // FACE
        // ─────────────────────────

        part(
            a,
            0, 1.91, 0.08,
            0.7, 0.71, 0.66,
            skin
        );


        // ─────────────────────────
        // EYES, CHEEKS AND ARMS
        // ─────────────────────────

        for (const s of [-1, 1]) {

            // Eyes

            part(
                a,
                s * 0.26, 1.97, 0.69,
                0.055, 0.095, 0.045,
                0x392119
            );

            // Blush

            part(
                a,
                s * 0.38, 1.83, 0.64,
                0.075, 0.04, 0.03,
                0xe48770
            );

            // Sleeves

            part(
                a,
                s * 0.43, 0.88, 0,
                0.15, 0.31, 0.18,
                cloth
            );

            // Hands

            part(
                a,
                s * 0.48, 0.64, 0.06,
                0.12, 0.14, 0.13,
                skin
            );
        }


        // Mouth

        part(
            a,
            0, 1.7, 0.72,
            0.1, 0.033, 0.03,
            wood
        );


        // Head accessories

       // ─────────────────────────
// INDIVIDUAL CHARACTER DESIGN
// ─────────────────────────

const brown = 0x47291f;

const lids = [];

for (const s of [-1, 1]) {

    // ─────────────────────────
    // EXPRESSIVE EYEBROWS
    // ─────────────────────────

    const brow = part(
        a,
        s * 0.26,
        2.15,
        0.69,
        0.115, 0.025, 0.026,
        brown
    );

    // Worried servant eyebrows

    brow.rotation.z =
        s * (i === 2 ? -0.36 : 0.09);


    // ─────────────────────────
    // EYE HIGHLIGHTS
    // ─────────────────────────

    const eye = a.children.find(

        m => m.position.x === s * 0.26
          && m.position.y === 1.97
    );

    const glint = part(
        a,
        s * 0.26 - 0.014,
        2,
        0.735,
        0.017, 0.02, 0.014,
        0xffffff
    );

    if (eye) {

        lids.push([eye, glint]);
    }


    // ─────────────────────────
    // MARY'S FLOWING VEIL
    // ─────────────────────────

    if (i === 0) {

        const veil = part(
            a,
            s * 0.64,
            1.65,
            0.04,
            0.17, 0.92, 0.32,
            0x75b8db
        );

        veil.rotation.z = s * 0.12;


        // Visible dark hair

        const fringe = part(
            a,
            s * 0.28,
            2.42,
            0.42,
            0.39, 0.15, 0.19,
            brown
        );

        fringe.rotation.z = -s * 0.33;
    }


    // ─────────────────────────
    // STEWARD'S MUSTACHE
    // ─────────────────────────

    if (i === 3) {

        const mustache = part(
            a,
            s * 0.115,
            1.79,
            0.765,
            0.145, 0.057, 0.065,
            brown
        );

        mustache.rotation.z = -s * 0.24;
    }
}


// ─────────────────────────
// MARY
// ─────────────────────────

if (i === 0) {

    // Soft blue head covering

    part(
        a,
        0, 2.61, 0.14,
        0.72, 0.19, 0.53,
        0xa6dcf5
    );

    // Golden brooch

    part(
        a,
        0, 1.09, 0.37,
        0.09, 0.09, 0.06,
        0xfac754
    );
}


// ─────────────────────────
// SERVANT
// ─────────────────────────

if (i === 2) {

    // Messy curls

    for (let k = -3; k <= 3; k++) {

        part(
            a,

            k * 0.192,

            2.60 - k * k * 0.034,

            0.39,

            0.19,

            k % 2 ? 0.18 : 0.225,

            0.21,

            0x533123
        );
    }


    // Simple cloth belt

    part(
        a,
        0, 0.66, 0,
        0.44, 0.069, 0.44,
        0xfdd59a
    );


    // Slightly shorter character

    a.children.forEach(m => {

        m.position.multiplyScalar(0.9);

        m.scale.multiplyScalar(0.9);
    });
}


// ─────────────────────────
// STEWARD
// ─────────────────────────

if (i === 3) {

    // Golden headband

    part(
        a,
        0, 2.44, 0.09,
        0.78, 0.105, 0.63,
        0xefb443
    );


    // Teal gemstone

    part(
        a,
        0, 2.44, 0.72,
        0.083, 0.106, 0.052,
        0x20837a
    );
}


// ─────────────────────────
// NATURAL BLINKING
// ─────────────────────────

for (const [eye, glint] of lids) {

    eye.userData.height = eye.scale.y;
}

a.userData.update = time => {

    const blink = Math.min(

        1,

        Math.abs(
            (time + i * 0.73) % 3.8 - 1.9
        ) * 12
    );

    for (const [eye, glint] of lids) {

        eye.scale.y =
            eye.userData.height *
            Math.max(0.1, blink);

        glint.visible = blink > 0.65;
    }
};
}


    // ─────────────────────────
    // SIX STONE WATER JARS
    // ─────────────────────────

    for (let i = 0; i < 6; i++) {

        const jar = new T.Group();

        jar.position.set(
            (i - 2.5) * 1.24,
            0,
            3
        );

        scene.add(jar);

        jars.push(jar);


        // Jar shadow

        part(
            jar,
            0, 0.02, 0,
            0.56, 0.02, 0.5,
            0xbe8f64
        );


        // Stone body

        part(
            jar,
            0, 0.57, 0,
            0.54, 0.65, 0.54,
            0xc6b6a3
        );


        // Rim

        part(
            jar,
            0, 1.11, 0,
            0.48, 0.1, 0.48,
            0xffedd5
        );


        // Empty inside

        water.push(

            part(
                jar,
                0, 1.19, 0,
                0.39, 0.035, 0.39,
                0x705446
            )
        );
    }


    // ─────────────────────────
    // CONNECT 3D OBJECTS TO STORY
    // ─────────────────────────

    // ─────────────────────────
// CHARACTER IDENTIFICATION
// ─────────────────────────

const characterNames = [

    "Mary",
    "Jesus",
    "Servant",
    "Steward"
];

const characterColors = [

    "#a8dff5",
    "#f3b58d",
    "#b7dfa5",
    "#d9b9ed"
];


// Create permanent name tags

const characterLabels = characterNames.map(
    (name, index) => {

        const tag = document.createElement("span");

        tag.className = "character-label";

        tag.textContent = name;

        tag.style.background =
            characterColors[index];

        return tag;
    }
);


// Position each tag above its character

function updateLabels() {

    camera.updateMatrixWorld();

    actors.forEach((actor, index) => {

        const position = actor.position.clone();

        position.y += 2.95 * actor.scale.x;

        position.project(camera);

        const tag = characterLabels[index];

        tag.style.left =
            ((position.x + 1) / 2 * 100) + "%";

        tag.style.top =
            ((1 - position.y) / 2 * 100) + "%";
    });
}

window.addEventListener(
    "resize",
    updateLabels
);

box.addEventListener("close", () => {

    window.removeEventListener(
        "resize",
        updateLabels
    );

}, { once: true });
    const ray = new T.Raycaster();

    let targets = [];

    // ─────────────────────────
// UPDATE CHARACTER INTERACTIONS
// ─────────────────────────

function sync() {

    // Restore the 3D environment

    if (!canvas.isConnected) {

        box.prepend(canvas);
    }


    // Restore the name tags

    characterLabels.forEach(tag => {

        if (!tag.isConnected) {

            box.appendChild(tag);
        }
    });


    // Get available response buttons

    const buttons = [

        ...box.querySelectorAll(
            ".cana-choices button"
        )
    ];

    const label =
        buttons[0]?.textContent || "";


    // ─────────────────────────
    // WHO IS CURRENTLY SPEAKING?
    // ─────────────────────────

    const currentSpeaker =

        box.querySelector(".cana-name")
            ?.textContent.trim() || "";

    const speakerID =

        characterNames.indexOf(currentSpeaker);


    // ─────────────────────────
    // WHO CAN BE CLICKED NEXT?
    // ─────────────────────────

    const nextID =

        /Mary/.test(label) ? 0 :

        /Jesus/.test(label) ? 1 :

        /servant/.test(label) ? 2 :

        /cup/.test(label) ? 3 :

        -1;


    const filling = buttons.length === 6;

    targets = [];


    // ─────────────────────────
    // UPDATE CHARACTERS
    // ─────────────────────────

    actors.forEach((actor, index) => {

        const speaking = index === speakerID;
        // CHARACTER REACTIONS

const reveal = box.querySelector(".cana-credit")
    ?.textContent.includes("/3 perspectives");

const tag = characterLabels[index];

tag.querySelector(".mood")?.remove();

const icon = reveal

    ? ["💛", "", "😮", "✨"][index]

    : index === 2 && speaking ? "💦" : "";


// Animated reaction bubbles

if (icon) {

    const badge = document.createElement("span");

    badge.className = "mood";

    badge.textContent = icon;

    badge.style.cssText = `
        position:absolute;
        top:115%;
        left:88%;
        font-size:clamp(21px,2vw,38px);
        line-height:1;
    `;

    tag.append(badge);

    if (!reduceMotion && badge.animate) {

        badge.animate(

            [
                {transform:"scale(.25)"},
                {transform:"scale(1.35)"},
                {transform:"scale(1)"}
            ],

            {duration:450}
        );
    }
}


// Actual facial expressions

if (index !== 1) {

    const k = index === 2 ? 0.9 : 1;

    if (!actor.userData.reaction) {

        const mouth = actor.children.find(m =>

            Math.abs(m.position.y - 1.7*k) < 0.001
            && m.position.x === 0
        );

        // Servant gets a surprised mouth
        // Mary and steward get smiles

        const shape = index === 2

            ? new T.SphereGeometry(
                0.091, 16, 12
            )

            : new T.TorusGeometry(
                0.115, 0.024, 8, 28, Math.PI
            );

        const face = part(

            actor,

            0, 1.72*k, 0.758*k,

            k, k, k,

            0x562927,

            shape
        );

        face.rotation.z = Math.PI;

        actor.userData.reaction = {
            mouth,
            face
        };
    }

    const {mouth, face} =
        actor.userData.reaction;

    if (mouth) mouth.visible = !reveal;

    face.visible = !!reveal;
}

        // Only enlarge the current speaker

        actor.scale.setScalar(

            speaking ? 1.08 : 1
        );


        // Highlight their name tag

        characterLabels[index]
            .classList.toggle(
                "speaking",
                speaking
            );


        // Keep the next character clickable

        if (index === nextID) {

            targets.push([
                actor,
                buttons[0]
            ]);
        }
    });


    // Update positions of name tags

    updateLabels();


    // ─────────────────────────
    // UPDATE WATER JARS
    // ─────────────────────────

   // ═══════════════════════════════
// THE MIRACLE AT CANA
// ═══════════════════════════════

// Identify the current story stage

const drawing =
    label.includes("Draw a sample");

const carrying =
    label.includes("Bring him a cup");

const tasting =
    label.includes("Ask the servant");


// ─────────────────────────
// ANIMATED WATER JARS
// ─────────────────────────

jars.forEach((jar, i) => {

    const full = filling

        ? buttons[i].disabled

        : drawing || carrying || tasting;

    const pool = water[i];


    // Create the empty jar opening

    if (!jar.userData.base) {

        jar.userData.base = part(

            jar,

            0, 1.19, 0,

            0.39, 0.035, 0.39,

            0x705446
        );

        pool.material.color.set(0x39bfea);
    }


    pool.visible = full;


    // Gradually fill the opening with water

    if (full && !pool.userData.filled) {

        const rise = t => {

            if (!box.open || !pool.visible) {
                return;
            }

            const p = Math.min(

                1,

                (t - startTime) / 480
            );


            // Raise the water slightly

            pool.position.y =
                1.198 + 0.035 * p;


            // Expand the visible water surface

            pool.scale.x =
            pool.scale.z =

                0.39 * Math.sqrt(p);


            if (p < 1) {

                requestAnimationFrame(rise);
            }
        };

        const startTime = performance.now();

        rise(
            startTime + (reduceMotion ? 480 : 0)
        );
    }


    pool.userData.filled = full;


    // Click any filled jar to draw a sample

    if (drawing) {

        targets.push([
            jar,
            buttons[0]
        ]);
    }


    // Click empty jars to fill them

    if (filling && !full) {

        targets.push([
            jar,
            buttons[i]
        ]);
    }
});


// ─────────────────────────
// CREATE THE GOLDEN CUP
// ─────────────────────────

if (!scene.userData.cup) {

    const cup = new T.Group();

    scene.add(cup);

    scene.userData.cup = cup;


    // Cup base

    part(

        cup,

        0, 0, 0,

        0.32, 0.06, 0.32,

        0xbf7339
    );


    // Cup stem

    part(

        cup,

        0, 0.21, 0,

        0.09, 0.25, 0.09,

        0xeaa64d
    );


    // Golden bowl

    part(

        cup,

        0, 0.59, 0,

        1, 1, 1,

        0xf2ae53,

        new T.CylinderGeometry(

            0.45,

            0.18,

            0.48,

            32
        )
    );


    // ─────────────────────────
    // THE WINE
    // ─────────────────────────

    const wine = part(

        cup,

        0, 0.84, 0,

        0.4, 0.028, 0.4,

        0x831447
    );

    cup.userData.wine = wine;


    // ─────────────────────────
    // GOLDEN SPARKLES
    // ─────────────────────────

    for (const s of [-1, 1]) {

        part(

            wine,

            s * 1.45, 6, 0,

            0.08, 6, 0.08,

            0xfff59a
        );


        part(

            wine,

            s * 1.45, 6, 0,

            0.33, 1.2, 0.08,

            0xfff59a
        );
    }
}


// ─────────────────────────
// CONTROL THE CUP
// ─────────────────────────

const cup = scene.userData.cup;


// Only appear during the correct story stages

cup.visible = carrying || tasting;


// Move from the servant to the steward

cup.position.set(

    tasting ? 3 : 1.9,

    0.75,

    1
);


// Reveal the wine when the steward tastes it

cup.userData.wine.visible = tasting;


    renderer.render(scene, camera);
}

    // ─────────────────────────
    // FIND CLICKED OBJECT
    // ─────────────────────────

    function findTarget(event) {

        const r = canvas.getBoundingClientRect();

        ray.setFromCamera(

            {
                x: 2 * (event.clientX - r.left)
                    / r.width - 1,

                y: 1 - 2 * (event.clientY - r.top)
                    / r.height
            },

            camera
        );

        return targets.find(([model]) =>

            ray.intersectObject(model, true).length

        );
    }


    // Change cursor on hover

    canvas.onpointermove = event => {

        canvas.style.cursor = findTarget(event)

            ? "pointer"

            : "default";
    };


    // Click characters and jars

    canvas.onclick = event => {

        const target = findTarget(event);

        if (target) {

            target[1].click();
        }
    };


    // ─────────────────────────
    // UPDATE WHEN STORY CHANGES
    // ─────────────────────────

    // ─────────────────────────
// LIVING CHARACTERS
// ─────────────────────────

const weddingClock = new T.Clock();

let weddingAnimation;

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function animateWedding() {

    if (!box.open) return;

    const time = weddingClock.getElapsedTime();

    if (!reduceMotion) {

        actors.forEach((actor, index) => {

            // Slight individual movements

            actor.rotation.z =
                Math.sin(
                    time * 1.4 + index
                ) * 0.012;

            // Gentle breathing

            if (index !== 1) {

                actor.scale.y =
                    actor.scale.x *
                    (
                        1 +
                        Math.sin(
                            time * 2 + index
                        ) * 0.009
                    );
            }

            // Jesus's existing blinking animation

            if (actor.userData.update) {

                actor.userData.update(time);
            }
        });
    }

    renderer.render(scene, camera);

    weddingAnimation =
        requestAnimationFrame(animateWedding);
}

animateWedding();

box.addEventListener("close", () => {

    cancelAnimationFrame(weddingAnimation);

}, { once: true });

    const observer = new MutationObserver(() => {

        observer.disconnect();

        sync();

        observer.observe(box, {
            childList: true,
            subtree: true
        });
    });

    observer.observe(box, {
        childList: true,
        subtree: true
    });

    sync();


    // ─────────────────────────
    // CLEAN UP WHEN LEAVING
    // ─────────────────────────

    box.addEventListener("close", () => {

        observer.disconnect();

        scene.traverse(model => {

            model.geometry?.dispose();

            model.material?.dispose();
        });

        renderer.dispose();

    }, { once: true });
}