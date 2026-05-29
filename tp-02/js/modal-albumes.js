// llena el modal con los datos del album al abrirlo
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modalAlbum');

    if (!modal) return;

    modal.addEventListener('show.bs.modal', event => {
        const boton = event.relatedTarget;

        const titulo = boton.getAttribute('data-titulo');
        const año = boton.getAttribute('data-año');
        const descripcion = boton.getAttribute('data-descripcion');
        const tracksRaw = boton.getAttribute('data-tracks');

        modal.querySelector('#modalAlbumTitulo').textContent = titulo;
        modal.querySelector('#modalAño').textContent = año;
        modal.querySelector('#modalDesc').textContent = descripcion;

        const lista = modal.querySelector('#modalTracks');
        lista.innerHTML = '';

        tracksRaw.split(',').forEach((track, index) => {
            const li = document.createElement('li');
            li.className = 'list-group-item bg-transparent border-secondary';
            li.style.color = '#b0b0b0';
            li.textContent = (index + 1) + '. ' + track.trim();
            lista.appendChild(li);
        });
    });
});
