document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('tema') === 'claro') {
        document.body.classList.add('theme-light');
    }
    const buscador = document.getElementById('buscador');
    buscador.addEventListener('focus', function() {
        buscador.classList.add('activo');
    });
    buscador.addEventListener('blur', function() {
        buscador.classList.remove('activo');
    });

    buscador.addEventListener('input', function() {
        const filtro = buscador.value.trim().toLowerCase();
        document.querySelectorAll('.fila-tarjetas').forEach(fila => {
            let algunaVisible = false;
            fila.querySelectorAll('.tarjeta-musical').forEach(card => {
                const nombre = card.querySelector('.nombre-cancion').textContent.toLowerCase();
                const artista = card.querySelector('.artista').textContent.toLowerCase();
                if (filtro === "" || nombre.includes(filtro) || artista.includes(filtro)) {
                    card.classList.remove('oculta');
                    algunaVisible = true;
                } else {
                    card.classList.add('oculta');
                }
            });
            fila.style.display = algunaVisible ? 'flex' : 'none';
        });
    });
});