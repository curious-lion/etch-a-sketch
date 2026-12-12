const MAX_GRID_SIZE = 100;  

const grid = document.querySelector("#grid");
const gridSize = 16



function generateGrid() {
    const numberSquares = gridSize * gridSize;

    for (let i = 0; i < (numberSquares); i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.addEventListener("mouseenter", () => square.style.backgroundColor = "black");

        grid.appendChild(square);
    }
}

generateGrid()

