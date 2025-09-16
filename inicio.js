document.addEventListener('DOMContentLoaded', function() {
    const sidebar = document.getElementById('sidebar');
    const toggle = document.getElementById('sidebar-toggle');
    const arrow = toggle.querySelector('.arrow');
    let sidebarOpen = true;

    toggle.onclick = function() {
        sidebarOpen = !sidebarOpen;
        if (sidebarOpen) {
            sidebar.classList.remove('sidebar-collapsed');
            arrow.style.transform = 'rotate(0deg)';
        } else {
            sidebar.classList.add('sidebar-collapsed');
            arrow.style.transform = 'rotate(180deg)';
        }
    };
    
    if (localStorage.getItem('tema') === 'claro') {
        document.body.classList.add('theme-light');
    }

    const cancionesEjemplo = [
        {
            nombre: 'Blinding Lights',
            artista: 'The Weeknd',
            img: 'https://i.scdn.co/image/ab67616d0000b273c6b6e6e3e1a7e2e2e2e2e2',
            audio: 'https://cdn.pixabay.com/audio/2022/10/16/audio_12b6fae6c7.mp3'
        },
        {
            nombre: 'Tusa',
            artista: 'Karol G & Nicki Minaj',
            img: 'https://i.scdn.co/image/ab67616d0000b273e6e6e6e6e6e6e6e6e6e6e6e6',
            audio: 'https://cdn.pixabay.com/audio/2022/10/18/audio_97a496c21e.mp3'
        },
        {
            nombre: 'Levitating',
            artista: 'Dua Lipa',
            img: 'https://i.scdn.co/image/ab67616d0000b273f6f6f6f6f6f6f6f6f6f6f6f6',
            audio: 'https://cdn.pixabay.com/audio/2022/09/20/audio_f5e6b12a20.mp3'
        },
        {
            nombre: 'Goosebumps',
            artista: 'Travis Scott',
            img: 'https://i.scdn.co/image/ab67616d0000b273d6d6d6d6d6d6d6d6d6d6d6',
            audio: 'https://cdn.pixabay.com/audio/2022/11/17/audio_4d9f957e84.mp3'
        }
    ];

    function renderCancionesInicio() {
        const cancionesDiv = document.getElementById('canciones');
        if (!cancionesDiv) return;
        cancionesEjemplo.forEach(c => {
            const card = document.createElement('div');
            card.className = 'song-card';
            card.innerHTML = `
                <img src="${c.img}" alt="${c.nombre}">
                <div class="song-info">
                    <div class="song-title">${c.nombre}</div>
                    <div class="song-artist">${c.artista}</div>
                </div>
                <audio src="${c.audio}"></audio>
                <button class="song-play">Reproducir</button>
            `;
            card.onclick = function(e) {
                if (e.target.classList.contains('song-play')) return;
                const audio = card.querySelector('audio');
                document.querySelectorAll('.song-card audio').forEach(a => {
                    if (a !== audio) { a.pause(); a.currentTime = 0; a.style.display = 'none'; }
                });
                audio.style.display = 'inline-block';
                audio.play();
            };
            card.querySelector('.song-play').onclick = function(e) {
                e.stopPropagation();
                const audio = card.querySelector('audio');
                document.querySelectorAll('.song-card audio').forEach(a => {
                    if (a !== audio) { a.pause(); a.currentTime = 0; a.style.display = 'none'; }
                });
                audio.style.display = 'inline-block';
                audio.play();
            };
            cancionesDiv.appendChild(card);
        });
    }
    renderCancionesInicio();
});