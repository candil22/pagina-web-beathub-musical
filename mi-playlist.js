document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('tema') === 'claro') {
        document.body.classList.add('theme-light');
    }

    function getPlaylist() {
        return JSON.parse(localStorage.getItem('miPlaylist') || '[]');
    }
    function setPlaylist(arr) {
        localStorage.setItem('miPlaylist', JSON.stringify(arr));
    }
    const listaContainer = document.getElementById('playlist-lista-container');
    const cancionesPanel = document.getElementById('playlist-canciones-panel');
    let playlist = getPlaylist();

    function renderCanciones() {
        if (!cancionesPanel) return;
        cancionesPanel.innerHTML = '';
        if (playlist.length === 0) {
            cancionesPanel.innerHTML = '<div style="text-align:center;color:#bbb;font-size:1.1rem;">No has agregado canciones aún.</div>';
            return;
        }
        playlist.forEach((c, idx) => {
            const row = document.createElement('div');
            row.className = 'cancion-row';
            row.innerHTML = `
                <img src="${c.img}" alt="${c.nombre}" class="cancion-img">
                <div class="cancion-info">
                    <div class="cancion-nombre">${c.nombre}</div>
                    <div class="cancion-artista">${c.artista}</div>
                </div>
                <button class="cancion-trash" type="button">🗑️</button>
            `;
            const trashBtn = row.querySelector('.cancion-trash');
            trashBtn.onmouseover = function() {
                if (!row.querySelector('.mensaje-eliminar')) {
                    const msg = document.createElement('div');
                    msg.className = 'mensaje-eliminar';
                    msg.textContent = 'Eliminar de la playlist';
                    row.appendChild(msg);
                    setTimeout(() => {
                        msg.remove();
                    }, 2000);
                }
            };
            trashBtn.onclick = function() {
                playlist.splice(idx, 1);
                setPlaylist(playlist);
                renderCanciones();
            };
            cancionesPanel.appendChild(row);
        });
    }

    if (listaContainer) {
        listaContainer.onclick = function() {
            cancionesPanel.classList.toggle('active');
        };
    }

    window.addEventListener('storage', function(e) {
        if (e.key === 'miPlaylist') {
            playlist = getPlaylist();
            renderCanciones();
        }
    });

    playlist = getPlaylist();
    renderCanciones();
});