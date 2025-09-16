document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('tema') === 'claro') {
        document.body.classList.add('theme-light');
    }
    const canciones = [
        {
            nombre: 'Blinding Lights',
            artista: 'The Weeknd',
            img: 'https://i.scdn.co/image/ab67616d0000b273c6b6e6e3e1a7e2e2e2e2e2e2'
        },
        {
            nombre: 'Tusa',
            artista: 'Karol G & Nicki Minaj',
            img: 'https://i.scdn.co/image/ab67616d0000b273e6e6e6e6e6e6e6e6e6e6e6e6'
        },
        {
            nombre: 'Levitating',
            artista: 'Dua Lipa',
            img: 'https://i.scdn.co/image/ab67616d0000b273f6f6f6f6f6f6f6f6f6f6f6f6'
        },
        {
            nombre: 'Goosebumps',
            artista: 'Travis Scott',
            img: 'https://i.scdn.co/image/ab67616d0000b273d6d6d6d6d6d6d6'
        }
    ];
    const tarjetas = document.getElementById('tarjetas-musicales');
    function renderTarjetas() {
        if (!tarjetas) return;
        const miPlaylist = JSON.parse(localStorage.getItem('miPlaylist') || '[]');
        tarjetas.innerHTML = '';
        canciones.forEach(c => {
            const agregada = miPlaylist.some(item => item.nombre === c.nombre && item.artista === c.artista);
            const card = document.createElement('div');
            card.className = 'tarjeta-musical';
            card.innerHTML = `
                <img src="${c.img}" alt="${c.nombre}" class="cancion-img">
                <div class="cancion-info">
                    <div class="cancion-nombre">${c.nombre}</div>
                    <div class="cancion-artista">${c.artista}</div>
                </div>
                <button class="agregar-btn"${agregada ? ' disabled' : ''}>${agregada ? 'Agregada' : 'Agregar'}</button>
            `;
            const btn = card.querySelector('.agregar-btn');
            btn.onclick = function() {
                if (!agregada) {
                    miPlaylist.push(c);
                    localStorage.setItem('miPlaylist', JSON.stringify(miPlaylist));
                    btn.textContent = 'Agregada';
                    btn.disabled = true;
                    if (!card.querySelector('.mensaje-agregado')) {
                        const msg = document.createElement('div');
                        msg.className = 'mensaje-agregado';
                        msg.textContent = 'Canción agregada exitosamente';
                        card.appendChild(msg);
                        setTimeout(() => {
                            msg.remove();
                        }, 3000);
                    }
                }
            };
            tarjetas.appendChild(card);
        });
    }
    renderTarjetas();
});