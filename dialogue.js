// ─────────────────────────
// DIALOGUE ELEMENTS
// ─────────────────────────

const dialogueContainer =
    document.getElementById("dialogue-container");

const characterName =
    document.getElementById("character-name");

const dialogueText =
    document.getElementById("dialogue-text");

const dialogueChoices =
    document.getElementById("dialogue-choices");

const nextDialogue =
    document.getElementById("next-dialogue");

const closeDialogueButton =
    document.getElementById("close-dialogue");

let typingInterval;

let currentLine = 0;

let currentConversation = [];

let isTyping = false;

let fullText = "";

let dialogueOpen = false;


// ─────────────────────────
// INTRODUCTORY CONVERSATION
// ─────────────────────────

const welcomeConversation = [

    {
        name: "Jesus",
        text: "Hello, traveler!"
    },

    {
        name: "Jesus",
        text: "There are many people along this road. Each of them has a story to share."
    },

    {
        name: "Jesus",
        text: "Some have seen extraordinary things. Others have heard a story that changed their lives."
    },

    {
        name: "Jesus",
        text: "Would you like to come and see?",

        choices: [

            {
                text: "Let's go!",
                action: beginAdventure
            },

            {
                text: "Tell me more",
                action: explainJourney
            },

            {
                text: "Maybe later",
                action: closeDialogue
            }
        ]
    }
];


// ─────────────────────────
// START A CONVERSATION
// ─────────────────────────

function startDialogue(conversation) {

    clearInterval(typingInterval);

    dialogueOpen = true;

    currentConversation = conversation;

    currentLine = 0;

    document.body.classList.add("talking");

    dialogueContainer.hidden = false;

    displayLine();

    nextDialogue.focus();
}


// ─────────────────────────
// DISPLAY EACH LINE
// ─────────────────────────

function displayLine() {

    clearInterval(typingInterval);

    const line = currentConversation[currentLine];

    characterName.textContent = line.name;

    dialogueChoices.innerHTML = "";

    dialogueText.textContent = "";

    fullText = line.text;

    nextDialogue.hidden = false;

    isTyping = true;

    let index = 0;

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    if (reducedMotion) {

        finishTyping();

        return;
    }

    typingInterval = setInterval(() => {

        dialogueText.textContent += fullText[index];

        index++;

        if (index >= fullText.length) {

            finishTyping();
        }

    }, 35);
}


// ─────────────────────────
// FINISH TYPING
// ─────────────────────────

function finishTyping() {

    clearInterval(typingInterval);

    dialogueText.textContent = fullText;

    isTyping = false;

    const line = currentConversation[currentLine];

    if (line.choices) {

        nextDialogue.hidden = true;

        showChoices(line.choices);
    }
}


// ─────────────────────────
// CLICK TO CONTINUE
// ─────────────────────────

function advanceDialogue() {

    if (!dialogueOpen) return;

    if (isTyping) {

        finishTyping();

        return;
    }

    const line = currentConversation[currentLine];

    if (line.choices) return;

    currentLine++;

    if (currentLine >= currentConversation.length) {

        closeDialogue();

        return;
    }

    displayLine();
}


// ─────────────────────────
// RESPONSE BUTTONS
// ─────────────────────────

function showChoices(choices) {

    dialogueChoices.innerHTML = "";

    choices.forEach(choice => {

        const button = document.createElement("button");

        button.textContent = choice.text;

        button.addEventListener("click", choice.action);

        dialogueChoices.appendChild(button);
    });

    dialogueChoices.querySelector("button")?.focus();
}


// ─────────────────────────
// CLOSE CONVERSATION
// ─────────────────────────

function closeDialogue() {

    clearInterval(typingInterval);

    dialogueOpen = false;

    isTyping = false;

    dialogueContainer.hidden = true;

    dialogueChoices.innerHTML = "";

    document.body.classList.remove("talking");

    document.querySelector(".play-button").focus();
}


// ─────────────────────────
// EXPLAIN THE JOURNEY
// ─────────────────────────

function explainJourney() {

    startDialogue([

        {
            name: "Narrator",
            text: "Together, we'll visit four places in the Gospel of John."
        },

        {
            name: "Narrator",
            text: "A wedding in Cana, a well in Samaria, a home in Bethany, and a garden in Jerusalem."
        },

        {
            name: "Narrator",
            text: "At each stop, listen carefully. What does each person know? What makes them believe?"
        },

        {
            name: "Narrator",
            text: "And what happens when they share their experiences with others?",

            choices: [

                {
                    text: "I'm ready!",
                    action: beginAdventure
                },

                {
                    text: "Go back",
                    action: closeDialogue
                }
            ]
        }
    ]);
}


// ─────────────────────────
// BEGIN THE JOURNEY
// ─────────────────────────

function beginAdventure() {

    startDialogue([

        {
            name: "Narrator",
            text: "Our first stop is a small village in Galilee called Cana."
        },

        {
            name: "Narrator",
            text: "A wedding celebration is underway. But behind the laughter and music, something has gone wrong..."
        },

        {
            name: "Narrator",
            text: "The wedding at Cana — John 2:1–11",

            choices: [

                {
                    text: "Return home",
                    action: closeDialogue
                }
            ]
        }
    ]);
}


// ─────────────────────────
// BUTTON CONTROLS
// ─────────────────────────

nextDialogue.addEventListener(
    "click",
    advanceDialogue
);

dialogueText.addEventListener(
    "click",
    advanceDialogue
);

closeDialogueButton.addEventListener(
    "click",
    closeDialogue
);

document.addEventListener("keydown", event => {

    if (!dialogueOpen) return;

    if (event.key === "Escape") {

        closeDialogue();
    }
});


// Allow the 3D world to start conversations

window.talkToJesus = function() {

    if (!dialogueOpen) {

        startDialogue(welcomeConversation);
    }
};