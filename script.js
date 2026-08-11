const heart = document.getElementById("heart");

// الگوی قلب
const pattern = [
    "   ❤️❤️   ❤️❤️   ",
    " ❤️❤️❤️❤️ ❤️❤️❤️❤️ ",
    "❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️",
    "❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️",
    " ❤️❤️❤️❤️❤️❤️❤️❤️❤️ ",
    "  ❤️❤️❤️❤️❤️❤️❤️❤️  ",
    "   ❤️❤️❤️❤️❤️❤️❤️   ",
    "    ❤️❤️❤️❤️❤️❤️    ",
    "     ❤️❤️❤️❤️❤️     ",
    "      ❤️❤️❤️❤️      ",
    "       ❤️❤️❤️       ",
    "        ❤️❤️        ",
    "         ❤️         "
];

// اندازه هر قلب
const heartSize = 25;

let delay = 0;

pattern.forEach((row, rowIndex) => {

    [...row].forEach((character, columnIndex) => {

        if (character !== "❤️" && character !== "❤") {
            return;
        }

        const item = document.createElement("div");

        item.className = "heart-item";

        item.innerHTML = "❤";

        item.style.left = `${columnIndex * 17}px`;
        item.style.top = `${rowIndex * 20}px`;

        item.style.animationDelay = `${delay}s`;

        heart.appendChild(item);

        delay += 0.035;
    });
    
});