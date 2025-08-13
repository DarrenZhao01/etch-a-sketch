const container = document.querySelector(".container");

function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function turnDark(square) {
    square.style.backgroundColor = getRandomColor();
}

function createGrid(size) {
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("grid-square");
        square.addEventListener("click", function () {
            turnDark(square);
        });
        container.appendChild(square);
    }
}

// Create a 16x16 grid
createGrid(16);
