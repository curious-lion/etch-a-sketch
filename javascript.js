const MAX_GRID_SIZE = 100;
const MIN_GRID_SIZE = 10;

const grid = document.querySelector("#grid");
const changeGridButton = document.querySelector("#change-grid");
const randomColorButton = document.querySelector("#random-color");

changeGridButton.addEventListener("click", updateGrid)
randomColorButton.addEventListener("click", toggleColorButton);

function generateGrid() {
    const gridSize = getCssGridSize();

    const numberSquares = gridSize * gridSize;

    for (let i = 0; i < (numberSquares); i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.addEventListener("mouseenter", () => draw(square));
        grid.appendChild(square);
    }
}

function draw(square) {
    if (randomColorButton.classList.contains("disabled")) {
        square.style.backgroundColor = "#000000";
        square.style.opacity = Number(square.style.opacity) + 0.1;
    } else {
        square.style.opacity = 1;
        square.style.backgroundColor = getRandomColor();
    }
}

function toggleColorButton() {
    randomColorButton.classList.toggle("disabled");
    clearGrid();
    generateGrid();
}

function getGridSizeFromUser() {
    const gridSize = getCssGridSize();

    while(true) {
        const input = prompt(`Enter the number of squares per side (${MIN_GRID_SIZE} - ${MAX_GRID_SIZE}):`, gridSize);

        if (input >= MIN_GRID_SIZE && input <= MAX_GRID_SIZE) {
            return Number(input);
        } else if (input === null) {
            return -1;
        } else {
            alert(`Please enter a valid number from ${MIN_GRID_SIZE} to ${MAX_GRID_SIZE}.`);
        }
    }
}

function updateGrid() {
    const input = getGridSizeFromUser();

    if(input === -1) {
        return;
    }

    setCssGridSize(input);
    clearGrid();
    generateGrid();
}

function clearGrid() {
    while (grid.firstChild) {
        grid.removeChild(grid.firstChild);
    }
}

function getCssGridSize() {
    return Number(window.getComputedStyle(document.querySelector("#grid")).getPropertyValue("--grid-size"));
}

function setCssGridSize(value) {
    const grid = document.querySelector("#grid");
    grid.style.setProperty("--grid-size", value);
}

function getRandomColor() {
    const hexValues = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += hexValues[Math.floor(Math.random() * 16)];
    }
    return color;
}

generateGrid();