let gridSize = 16;
const container = document.querySelector("#grid-container");

function createGrid(gridSize) {
    let containerSize = 500;

    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            const pixel = document.createElement("div");
            pixel.classList.add("pixel");
            pixel.style.width = `${containerSize/gridSize}px`;
            pixel.style.height = `${containerSize/gridSize}px`;
            pixel.addEventListener("mouseenter", () => {
                pixel.style.background = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`
            });
            container.appendChild(pixel);
        }
    }
}

function clearGrid() {
    container.replaceChildren();
    createGrid(gridSize);
}

function changeGrid() {
    while (true) {
        const input = prompt("Type a value for grid size. (1-100)");
        
        if (input === null) {
            return;
        }

        const value = Number(input);
        
        if (Number.isInteger(value) && value >= 1 && value <= 100) {
            gridSize = value;
            break;
        }

        alert("Invalid value! Type a value for grid size. (1-100)");
    }
    
    container.replaceChildren();
    createGrid(gridSize);
}

createGrid(gridSize);

const btnGrid = document.querySelector("#btn-grid");
btnGrid.addEventListener("click", changeGrid);

const btnClear = document.querySelector("#btn-clear");
btnClear.addEventListener("click", clearGrid);