document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('tema') === 'claro') {
        document.body.classList.add('theme-light');
    }

    const perfiles = [
        { nombre: "Ana Torres", usuario: "ana_torres", img: "https://randomuser.me/api/portraits/women/44.jpg" },
        { nombre: "Carlos Ruiz", usuario: "carlitox", img: "https://randomuser.me/api/portraits/men/32.jpg" },
        { nombre: "Lucía Gómez", usuario: "lucia.gm", img: "https://randomuser.me/api/portraits/women/68.jpg" },
        { nombre: "Pedro Sánchez", usuario: "pedrosan", img: "https://randomuser.me/api/portraits/men/41.jpg" },
        { nombre: "Valentina Ríos", usuario: "valen_rios", img: "https://randomuser.me/api/portraits/women/12.jpg" },
        { nombre: "Juan Pablo", usuario: "jpablo", img: "https://randomuser.me/api/portraits/men/23.jpg" }
    ];
    let amigos = JSON.parse(localStorage.getItem('amigosGithub') || '[]');
    const lista = document.getElementById('amigos-lista');
    const buscador = document.getElementById('buscador-amigos');

    function renderAmigos(filtro = "") {
        if (!lista) return;
        lista.innerHTML = '';
        const perfilesFiltrados = perfiles.filter(p => p.nombre.toLowerCase().includes(filtro) || p.usuario.toLowerCase().includes(filtro));
        if (perfilesFiltrados.length === 0) {
            lista.innerHTML = '<div style="text-align:center;color:#bbb;font-size:1.1rem;margin-top:2rem;">No se encontraron usuarios.</div>';
            return;
        }
        perfilesFiltrados.forEach(p => {
            const div = document.createElement('div');
            div.className = 'amigo-row';
            div.innerHTML = `
                <img src="${p.img}" alt="${p.nombre}" class="amigo-foto">
                <div class="amigo-info">
                    <div class="amigo-nombre">${p.nombre}</div>
                    <div class="amigo-usuario">@${p.usuario}</div>
                </div>
                ${amigos.includes(p.usuario)
                    ? `<span class="amigo-amigo">sois amigos en Beathub</span>`
                    : `<button class="amigo-btn">Añadir</button>`}
            `;
            if (!amigos.includes(p.usuario)) {
                div.querySelector('.amigo-btn').onclick = function() {
                    amigos.push(p.usuario);
                    localStorage.setItem('amigosGithub', JSON.stringify(amigos));
                    renderAmigos(buscador.value.trim().toLowerCase());
                };
            }
            lista.appendChild(div);
        });
    }

    if (buscador) {
        buscador.addEventListener('input', function() {
            renderAmigos(buscador.value.trim().toLowerCase());
        });
    }

    renderAmigos();
});