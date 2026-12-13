// ─────────────────────────
// CHAPTER 1
// THE WEDDING AT CANA
// John 2:1–11
// ─────────────────────────

window.canaScene = function () {

    const box = document.createElement("dialog");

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

    function say(name, words, choices) {

        box.innerHTML = `

            <small>
                🍇 CANA · JOHN 2:1–11 · Adapted dialogue
            </small>

            <hr style="
                margin:16px;
                border:1px dashed #dfbd87;
            ">

            <h2>${name}</h2>

            <p aria-live="polite">
                ${words}
            </p>

            <div style="
                display:flex;
                flex-wrap:wrap;
                justify-content:center;
                gap:14px;
            "></div>

            <button style="
                font-size:16px;
                padding:8px;
                width:145px;
                background:#fff1cf;
            ">
                ← Map
            </button>
        `;

        box.querySelector("button").onclick = () => {

            box.close();
        };

        const row = box.querySelector("div");

        for (const [label, action] of choices) {

            const b = document.createElement("button");

            b.textContent = label;

            b.style.cssText = `
                margin:0;
                width:auto;
                font-size:18px;
                padding:11px 16px;
            `;

            b.onclick = () => action(b);

            row.append(b);
        }

        row.firstChild.focus();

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
                                ["Bring him a cup", taste]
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

    function taste() {

        say(

            "Steward",

            "What wonderful wine! Most people serve the best first. You’ve kept it until now!",

            [

                ["Ask the servant", () => say(

                    "Servant",

                    "He doesn’t know where it came from. We do. We drew it from those jars!",

                    [

                        ["Look at the disciples", () => say(

                            "Narrator",

                            "John calls this Jesus’s first sign. It revealed his glory, and his disciples believed in him.",

                            [
                                ["Reflect", reflect]
                            ]
                        )]
                    ]
                )]
            ]
        );
    }


    // ─────────────────────────
    // SCENE 5
    // THEOLOGICAL REFLECTION
    // ─────────────────────────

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