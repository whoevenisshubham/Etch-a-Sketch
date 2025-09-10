const gridContainer = document.getElementById('grid-container');
const resizeButton = document.getElementById('resize-button');
const colorBtn = document.getElementById('color-btn');
const eraserBtn = document.getElementById('eraser-btn');
const resetBtn = document.getElementById('reset-btn');

let currentMode = 'color'; //Can be 'color' or 'eraser'  mode

function createGrid(size) {
    gridContainer.innerHTML = '';
    const totalSquares = size * size;
    const squareSize = 800 / size;

    for(let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        square.addEventListener('mouseover', handleMouseOver);
        gridContainer.appendChild(square);
    }
}

function handleMouseOver(event) {
    const square = event.target;
    
    if (currentMode === 'eraser') {
        square.style.backgroundColor = '#ffffff';
        square.removeAttribute('data-interactions');
    } else if (currentMode === 'color') {
        const hasColor = square.style.backgroundColor !== '' && square.style.backgroundColor !== 'rgb(255, 255, 255)';

        if (!hasColor) {
            const randomColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
            square.style.backgroundColor = randomColor;
            square.dataset.interactions = 1;
        } else {
            let interactions = parseInt(square.dataset.interactions || 0);
            if (interactions < 10) {
                const currentColor = square.style.backgroundColor;
                const rgb = currentColor.match(/\d+/g).map(Number);

                const newR = Math.max(0, rgb[0] - 25.5);
                const newG = Math.max(0, rgb[1] - 25.5);
                const newB = Math.max(0, rgb[2] - 25.5);
                
                square.style.backgroundColor = `rgb(${newR}, ${newG}, ${newB})`;
                square.dataset.interactions = interactions + 1;
            }
        }
    }
}

function resizeGrid() {
    let newSize = prompt("Enter number of squares per side (max 100):");
    newSize = parseInt(newSize);

    if (newSize && newSize > 0 && newSize <= 100) {
        createGrid(newSize);
    } else if (newSize !== null) {
        alert("Please enter a valid number between 1 and 100.");
    }
}

function setMode(mode) {
    currentMode = mode;
    if (mode === 'color') {
        colorBtn.classList.add('active');
        eraserBtn.classList.remove('active');
    } else if (mode === 'eraser') {
        eraserBtn.classList.add('active');
        colorBtn.classList.remove('active');
    }
}

function resetGrid() {
    const squares = gridContainer.querySelectorAll('.grid-square');
    squares.forEach(square => {
        square.style.backgroundColor = '#ffffff';
        square.removeAttribute('data-interactions');
    });
}

resizeButton.addEventListener('click', resizeGrid);
colorBtn.addEventListener('click', () => setMode('color'));
eraserBtn.addEventListener('click', () => setMode('eraser'));
resetBtn.addEventListener('click', resetGrid);

window.onload = () => {
    createGrid(16);
    setMode('color');
};