const MAX_GRID_SIZE = 100;
const MIN_GRID_SIZE = 10;

const grid = document.querySelector("#grid");
const button = document.querySelector("#change-grid");
button.addEventListener("click", updateGrid)

let gridSize = 16

function generateGrid() {
    const numberSquares = gridSize * gridSize;

    for (let i = 0; i < (numberSquares); i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.addEventListener("mouseenter", () => square.style.backgroundColor = "black");
        grid.appendChild(square);
    }
}

function getGridSizeFromUser() {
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

    gridSize = input;
    updateGridMeasurements();
    clearGrid();
    generateGrid();
    console.log(gridSize)
}

function clearGrid() {
    while (grid.firstChild) {
        grid.removeChild(grid.firstChild);
    }
}
 
function updateGridMeasurements() {
    const squareSize = Math.floor(100 / gridSize);
    const gridWidth = gridSize * squareSize;
    document.documentElement.style.setProperty("--square-size", squareSize + "vw");
    document.documentElement.style.setProperty("--grid-width", gridWidth + "vw");
}

generateGrid();