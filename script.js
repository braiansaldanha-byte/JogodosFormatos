document.addEventListener('DOMContentLoaded', () => {
    let score = 0;
    let draggedElement = null;

    const shapeNameMap = {
        circle: 'Círculo',
        square: 'Quadrado',
        triangle: 'Triângulo',
        star: 'Estrela'
    };

    const shapes = document.querySelectorAll('.shape');
    const dropZones = document.querySelectorAll('.drop-zone');
    const scoreElement = document.getElementById('score');
    const congratulations = document.getElementById('congratulations');

    shapes.forEach(shape => {
        shape.addEventListener('dragstart', dragStart);
        shape.addEventListener('dragend', dragEnd);
    });

    dropZones.forEach(zone => {
        zone.addEventListener('dragover', dragOver);
        zone.addEventListener('dragenter', dragEnter);
        zone.addEventListener('dragleave', dragLeave);
        zone.addEventListener('drop', drop);
    });

    function dragStart(e) {
        draggedElement = this;
        try { e.dataTransfer.setData('text/plain', ''); } catch (err) {}
        this.style.opacity = '0.5';
    }

    function dragEnd() {
        this.style.opacity = '1';
    }

    function dragOver(e) {
        e.preventDefault();
    }

    function dragEnter(e) {
        e.preventDefault();
        if (!this.classList.contains('filled')) {
            this.classList.add('drag-over');
        }
    }

    function dragLeave() {
        this.classList.remove('drag-over');
    }

    function drop(e) {
        e.preventDefault();
        this.classList.remove('drag-over');

        if (this.classList.contains('filled')) return;
        if (!draggedElement) return;

        const shapeType = draggedElement.getAttribute('data-shape');
        const zoneType = this.getAttribute('data-shape');

        if (shapeType === zoneType) {
            const clonedShape = draggedElement.cloneNode(true);
            clonedShape.style.cursor = 'default';
            clonedShape.removeAttribute('draggable');
            clonedShape.style.opacity = '1';

            const placeholder = this.querySelector('.drop-shape');
            if (placeholder) placeholder.remove();

            this.appendChild(clonedShape);
            this.classList.add('filled');

            if (draggedElement.parentNode) draggedElement.remove();

            score++;
            if (scoreElement) scoreElement.textContent = score;

            if (score === 4 && congratulations) {
                congratulations.style.display = 'block';
            }
        }
    }

    function resetGame() {
        score = 0;
        if (scoreElement) scoreElement.textContent = score;
        if (congratulations) congratulations.style.display = 'none';
        dropZones.forEach(zone => {
            zone.classList.remove('filled');
            const shapeKey = zone.getAttribute('data-shape');
            zone.innerHTML = `<div class="drop-shape ${shapeKey}" aria-hidden="true"></div>`;
        });

        const shapesOrder = ['circle', 'square', 'triangle', 'star'];
        shuffleArray(shapesOrder);

        const shapesContainer = document.getElementById('shapesContainer');
        if (shapesContainer) {
            shapesContainer.innerHTML = shapesOrder.map(s => `
                <div class="shape ${s}" draggable="true" data-shape="${s}"></div>
            `).join('');

            const newShapes = shapesContainer.querySelectorAll('.shape');
            newShapes.forEach(shape => {
                shape.addEventListener('dragstart', dragStart);
                shape.addEventListener('dragend', dragEnd);
            });
        }
    }

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    window.resetGame = resetGame;
});
