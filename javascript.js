const MAX_GRID_SIZE = 100;
const MIN_GRID_SIZE = 10;

const grid = document.querySelector("#grid");
const changeGridButton = document.querySelector("#change-grid");
const randomColorButton = document.querySelector("#random-color");
changeGridButton.addEventListener("click", updateGrid)
randomColorButton.addEventListener("click", () => randomColorButton.classList.toggle("disabled"));

function generateGrid() {
    const gridSize = getCssGridSize();

    const numberSquares = gridSize * gridSize;

    for (let i = 0; i < (numberSquares); i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.addEventListener("mouseenter", () => square.style.backgroundColor = "black");
        grid.appendChild(square);
    }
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

generateGrid();