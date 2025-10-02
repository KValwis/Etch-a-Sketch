


createGrid(16);

const container = document.querySelector('.container');

container.addEventListener('mouseover', (e) => {

    if (e.target.classList.contains('box')) {
        let currentOpacity = e.target.style.opacity;
        e.target.style.backgroundColor = 'red';
    }
}); 

const resetGridButton = document.getElementById('resetGridButton');
resetGridButton.addEventListener('click', () => {
    let newSize = prompt("Enter new grid size (max 100): ");
    if (newSize !== null) {
        newSize = Math.min(100, Math.max(1, parseInt(newSize)));
        container.innerHTML = '';
        createGrid(newSize);
    }       
});

function createGrid(n) {
    const container = document.querySelector('.container');

for (let i = 0; i < n; ++i) {
    const row = document.createElement('div');
    row.classList.add('row');
    for (let j = 0; j < n; ++j) {
        const box = document.createElement('div');
        box.classList.add('box');
        row.appendChild(box);
    }
    container.appendChild(row);
}
}
