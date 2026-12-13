const popup = document.getElementById("popup");

const popupTitle = document.getElementById("popup-title");

const popupText = document.getElementById("popup-text");

function startGame() {

    window.talkToJesus();
}

function showAbout() {

    popupTitle.textContent = "Along the Journey";

    popupText.textContent =
        "Explore four encounters in the Gospel of John and discover how people come to believe through signs, conversations, trust, and personal testimony. Created by Dani Pham.";

    popup.showModal();
}

function closePopup() {
    popup.close();
}