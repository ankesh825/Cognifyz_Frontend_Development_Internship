const DEFAULT_COLOR = { name: "Default", hex: "#f3f6fb" };

const COLOR_PALETTE = [
    { name: "Soft Sky", hex: "#dbeafe" },
    { name: "Mint Green", hex: "#d1fae5" },
    { name: "Warm Cream", hex: "#fef3c7" },
    { name: "Lavender Mist", hex: "#ede9fe" },
    { name: "Peach Blush", hex: "#ffe4e6" },
    { name: "Aqua Breeze", hex: "#cffafe" }
];

let currentIndex = -1;
let changeCount = 0;

const changeColorBtn = document.getElementById("changeColorBtn");
const resetColorBtn = document.getElementById("resetColorBtn");
const colorNameEl = document.getElementById("colorName");
const clickCountEl = document.getElementById("clickCount");

function applyBackgroundColor(colorObj) {
    document.body.style.backgroundColor = colorObj.hex;
    colorNameEl.textContent = `${colorObj.name} (${colorObj.hex})`;
}

changeColorBtn.addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % COLOR_PALETTE.length;
    changeCount += 1;

    applyBackgroundColor(COLOR_PALETTE[currentIndex]);
    clickCountEl.textContent = changeCount;
});

resetColorBtn.addEventListener("click", function () {
    currentIndex = -1;
    applyBackgroundColor(DEFAULT_COLOR);
});
