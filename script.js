const container = document.querySelector('.container');

function turnDark(square) {
    square.style.backgroundColor = 'black';
}


function createGrid(size) {
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');
        square.addEventListener('click', function() {
            turnDark(square);
        });
        container.appendChild(square);
    }
}

// Create a 16x16 grid
createGrid(16);




