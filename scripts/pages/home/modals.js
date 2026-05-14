const modalImagen = document.getElementById('modalImagen');
const modalImagenImg = document.getElementById('modalImagenImg');
const modalImagenLienzo = document.getElementById('modalImagenLienzo');
//
const cerrarModalImagen = document.getElementById('cerrarModalImagen');
//
const modalZoomMas = document.getElementById('modalZoomMas');
const modalZoomMenos = document.getElementById('modalZoomMenos');
const modalZoomReset = document.getElementById('modalZoomReset');

let escalaModal = 1, tx = 0, ty = 0, dragging = false, startX = 0, startY = 0, ox = 0, oy = 0;

function applyModal() {
    modalImagenImg.style.transform = `translate(${tx}px, ${ty}px) scale(${escalaModal})`;
    modalImagenLienzo.classList.toggle('arrastrando', dragging);
}

function resetModal() { 
    tx = 0; 
    ty = 0; 
    escalaModal = 1; 
    applyModal(); 
}

function openModal(src) { 
    modalImagenImg.src = src; 
    resetModal(); 
    modalImagen.classList.add('activo'); 
}

function closeModal() { 
    modalImagen.classList.remove('activo'); 
    modalImagenImg.src = ''; resetModal(); 
}

cerrarModalImagen.onclick = closeModal;
//
modalImagen.onclick = (e) => { if (e.target === modalImagen) closeModal(); };
modalZoomMas.onclick = () => { escalaModal = Math.min(escalaModal + 0.2, 5); applyModal(); };
modalZoomMenos.onclick = () => { escalaModal = Math.max(escalaModal - 0.2, 1); if (escalaModal === 1) { tx = 0; ty = 0; } applyModal(); };
modalZoomReset.onclick = resetModal;

modalImagenLienzo.addEventListener('mousedown', (e) => {
    if (escalaModal <= 1) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    ox = tx;
    oy = ty;
    applyModal();
    e.preventDefault();
});

window.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    tx = ox + (e.clientX - startX);
    ty = oy + (e.clientY - startY);
    applyModal();
});

window.addEventListener('mouseup', () => {
    dragging = false;
    applyModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalImagen.classList.contains('activo')) closeModal();
});