document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('tema') === 'claro') {
        document.body.classList.add('theme-light');
    }

    const playlistsRow = document.getElementById('playlists-row');
    const playlistPanel = document.getElementById('playlist-panel');
    let playlists = JSON.parse(localStorage.getItem('playlists') || '[]');
    
    function renderPlaylists() {
        if (!playlistsRow) return;
        playlistsRow.innerHTML = '';
        playlists.forEach((pl, idx) => {
            const card = document.createElement('div');
            card.className = 'playlist-card';
            card.innerHTML = `
                <div class="playlist-title">${pl.nombre}</div>
                <div class="playlist-count">${pl.canciones.length} canciones</div>
            `;
            card.onclick = () => openPlaylist(idx);
            playlistsRow.appendChild(card);
        });
        if (playlists.length < 10) {
            const addBtn = document.createElement('div');
            addBtn.className = 'add-playlist-btn';
            addBtn.innerHTML = '+';
            addBtn.onclick = () => {
                const nombre = prompt('Nombre de la playlist:');
                if (nombre && nombre.trim() !== '') {
                    playlists.push({ nombre, canciones: [] });
                    localStorage.setItem('playlists', JSON.stringify(playlists));
                    renderPlaylists();
                }
            };
            playlistsRow.appendChild(addBtn);
        }
    }

    renderPlaylists();

    function openPlaylist(idx) {
        if (!playlistPanel) return;
        playlistPanel.innerHTML = '';
        const pl = playlists[idx];
        const title = document.createElement('h3');
        title.textContent = `Playlist: ${pl.nombre}`;
        const closeBtn = document.createElement('button');
        closeBtn.textContent = 'Cerrar';
        closeBtn.onclick = () => playlistPanel.classList.remove('active');
        const songList = document.createElement('div');
        songList.id = 'playlist-songs';
        playlistPanel.appendChild(closeBtn);
        playlistPanel.appendChild(title);
        playlistPanel.appendChild(songList);
        playlistPanel.classList.add('active');
        renderPlaylistSongs(idx);
    }

    function renderPlaylistSongs(idx) {
        const pl = playlists[idx];
        const cont = document.getElementById('playlist-songs');
        if (!cont) return;
        cont.innerHTML = '';
        pl.canciones.forEach(c => {
            const div = document.createElement('div');
            div.className = 'playlist-song';
            div.textContent = `${c.nombre} - ${c.artista}`;
            cont.appendChild(div);
        });
    }

    const btnAmigos = document.getElementById('btn-amigos');
    if (btnAmigos) {
        btnAmigos.onclick = function() {
            window.location.href = 'añade-amigos.html';
        };
    }
    const btnChatear = document.getElementById('btn-chatear');
    if (btnChatear) {
        btnChatear.onclick = function() {
            window.location.href = 'chat_amigos.html';
        };
    }

    const chatBtn = document.getElementById('chat-btn');
    const chatOptions = document.getElementById('chat-options');
    if (chatBtn && chatOptions) {
        chatBtn.onclick = () => {
            chatOptions.classList.toggle('active');
        };
    }
});