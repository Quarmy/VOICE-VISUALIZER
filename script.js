// script.js
const notesContainer = document.querySelector('.notes-container');
const micElement = document.querySelector('.mic');
const noteIcons = ["\uf001", "\uf025"]; // Font Awesome codes for music notes
const noteColors = ['#823ca6', '#aab3d2', '#5acee3', '#1b7d8f', '#f30bf5', '#fff', '#fff', '#fff'];

// --- Existing code for scattered notes ---
function createNote() {
    const note = document.createElement('i');
    note.className = 'note fas';
    note.textContent = noteIcons[Math.floor(Math.random() * noteIcons.length)];
    const micRect = micElement.getBoundingClientRect();
    const micCenterX = micRect.left + micRect.width / 2;
    const micCenterY = micRect.top + micRect.height / 2;
    note.style.left = `${micCenterX}px`;
    note.style.top = `${micCenterY}px`;
    const destX = Math.random() * 800 - 400;
    const destY = Math.random() * 800 - 400;
    const size = Math.random() * 1 + 0.5;
    const duration = Math.random() * 3 + 2;
    const delay = Math.random() * 0.5;
    const randomColor = noteColors[Math.floor(Math.random() * noteColors.length)];
    note.style.color = randomColor;
    note.style.setProperty('--dest-x', `${destX}px`);
    note.style.setProperty('--dest-y', `${destY}px`);
    note.style.setProperty('--note-size', size);
    note.style.animation = `scatter ${duration}s linear ${delay}s forwards`;
    notesContainer.appendChild(note);
    note.addEventListener('animationend', () => {
        note.remove();
    });
}
setInterval(createNote, 40);