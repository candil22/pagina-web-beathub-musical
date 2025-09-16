// main.js - Neon Music App
// Guardar datos y manejar navegación

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('register-form');
    const temaSelect = document.getElementById('tema');
    const btnRegistrarse = document.getElementById('btn-registrarse');
    const btnCorreo = document.getElementById('btn-correo');
    const registroCampos = document.getElementById('registro-campos');
    const correoCampos = document.getElementById('correo-campos');
    const btnFinalizar = document.getElementById('btn-finalizar');
    const btnListo = document.getElementById('btn-listo');

    if (temaSelect) {
        // Cambia el tema al instante al seleccionar
        temaSelect.addEventListener('change', function () {
            document.body.classList.toggle('theme-light', temaSelect.value === 'claro');
        });
        // Aplica el tema por defecto al cargar
        document.body.classList.toggle('theme-light', temaSelect.value === 'claro');
    }
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value.trim();
            const edad = parseInt(document.getElementById('edad').value, 10);
            const tema = document.getElementById('tema').value;
            const genero = document.getElementById('genero').value;
            if (!nombre || !genero || !edad || isNaN(edad)) {
                alert('Por favor, completa todos los campos.');
                return;
            }
            localStorage.setItem('nombre', nombre);
            localStorage.setItem('edad', edad);
            localStorage.setItem('tema', tema);
            localStorage.setItem('genero', genero);
            sessionStorage.setItem('mostrarBienvenida', '1');
            window.location.href = 'inicio.html';
        });
    }

    // Página de inicio
    if (window.location.pathname.includes('inicio.html')) {
        const nombre = localStorage.getItem('nombre');
        const edad = parseInt(localStorage.getItem('edad'), 10);
        const tema = localStorage.getItem('tema');
        const genero = localStorage.getItem('genero');
        if (!nombre || !genero || !edad || isNaN(edad)) {
            window.location.href = 'index.html';
            return;
        }
        document.body.classList.toggle('theme-light', tema === 'claro');
        document.getElementById('saludo').innerHTML = `¡Hola <span class="neon">${nombre}</span>! Estas escuchando música de <span class="neon">${genero}</span>`;
        cargarCanciones(genero, nombre, edad);

        // Mostrar mensaje de bienvenida solo si viene de registro
        if (sessionStorage.getItem('mostrarBienvenida')) {
            const msg = document.getElementById('mensaje-bienvenida');
            if (msg) {
                msg.textContent = "Bienvenid@ a Beathub, siéntete como en casa y disfruta la experiencia";
                msg.style.display = "block";
                msg.classList.remove('fadeOut');
                msg.classList.add('mensaje-bienvenida');
                setTimeout(() => {
                    msg.style.display = "none";
                    sessionStorage.removeItem('mostrarBienvenida');
                }, 4000);
            }
        }
    }

    btnRegistrarse.addEventListener('click', function () {
        registroCampos.style.display = 'block';
        correoCampos.style.display = 'none';
    });

    btnCorreo.addEventListener('click', function () {
        correoCampos.style.display = 'block';
        registroCampos.style.display = 'none';
    });

    if (btnFinalizar) {
        btnFinalizar.addEventListener('click', function () {
            window.location.href = 'inicio.html';
        });
    }

    if (btnListo) {
        btnListo.addEventListener('click', function () {
            const nombre = document.getElementById('nombre').value.trim();
            const edad = parseInt(document.getElementById('edad').value, 10);
            const tema = document.getElementById('tema').value;
            const genero = document.getElementById('genero').value;
            if (!nombre || !genero || !edad || isNaN(edad)) {
                alert('Por favor, completa todos los campos.');
                return;
            }
            localStorage.setItem('nombre', nombre);
            localStorage.setItem('edad', edad);
            localStorage.setItem('tema', tema);
            localStorage.setItem('genero', genero);
            sessionStorage.setItem('mostrarBienvenida', '1');
            window.location.href = 'inicio.html';
        });
    }

    // Guardar datos del perfil
    const perfilForm = document.getElementById('perfil-form');
    if (perfilForm) {
        // Cargar datos guardados
        const perfilData = JSON.parse(localStorage.getItem('perfilData') || '{}');
        if (perfilData.nombre) perfilForm.nombre.value = perfilData.nombre;
        if (perfilData.fecha) perfilForm.fecha.value = perfilData.fecha;
        if (perfilData.descripcion) perfilForm.descripcion.value = perfilData.descripcion;
        if (perfilData.foto) {
            const img = perfilForm.querySelector('.foto-perfil img');
            if (img) img.src = perfilData.foto;
        }

        perfilForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const nombre = perfilForm.nombre.value;
            const fecha = perfilForm.fecha.value;
            const descripcion = perfilForm.descripcion.value;
            let foto = '';
            const fileInput = perfilForm.foto;
            if (fileInput && fileInput.files && fileInput.files[0]) {
                const reader = new FileReader();
                reader.onload = function (evt) {
                    foto = evt.target.result;
                    localStorage.setItem('perfilData', JSON.stringify({ nombre, fecha, descripcion, foto }));
                    const img = perfilForm.querySelector('.foto-perfil img');
                    if (img) img.src = foto;
                };
                reader.readAsDataURL(fileInput.files[0]);
            } else {
                foto = perfilData.foto || '';
                localStorage.setItem('perfilData', JSON.stringify({ nombre, fecha, descripcion, foto }));
            }
        });
    }
});

function cargarCanciones(genero, usuario, edad) {
    // Ejemplo de canciones por género con imágenes de álbum
    const canciones = {
        pop: [
            { nombre: 'Blinding Lights', artista: 'The Weeknd', anio: 2019, imagen: 'https://upload.wikimedia.org/wikipedia/en/0/09/The_Weeknd_-_After_Hours.png' },
            { nombre: 'Levitating', artista: 'Dua Lipa', anio: 2020, imagen: 'https://upload.wikimedia.org/wikipedia/en/0/0b/Dua_Lipa_-_Future_Nostalgia_%28Official_Album_Cover%29.png' },
            { nombre: 'As It Was', artista: 'Harry Styles', anio: 2022, imagen: 'https://upload.wikimedia.org/wikipedia/en/a/a0/Harry_Styles_-_Harry%27s_House.png' }
        ],
        rock: [
            { nombre: 'Smells Like Teen Spirit', artista: 'Nirvana', anio: 1991, imagen: 'https://upload.wikimedia.org/wikipedia/en/b/b7/NirvanaNevermindalbumcover.jpg' },
            { nombre: 'In The End', artista: 'Linkin Park', anio: 2000, imagen: 'https://upload.wikimedia.org/wikipedia/en/0/02/Linkin_Park_Hybrid_Theory_Album_Cover.jpg' },
            { nombre: 'Seven Nation Army', artista: 'The White Stripes', anio: 2003, imagen: 'https://upload.wikimedia.org/wikipedia/en/2/2e/Elephant%2C_The_White_Stripes.png' }
        ],
        reggaeton: [
            { nombre: 'Tusa', artista: 'Karol G & Nicki Minaj', anio: 2019, imagen: 'https://upload.wikimedia.org/wikipedia/en/2/2d/Karol_G_and_Nicki_Minaj_-_Tusa.png' },
            { nombre: 'Baila Baila Baila', artista: 'Ozuna', anio: 2019, imagen: 'https://upload.wikimedia.org/wikipedia/en/2/2d/Ozuna_-_Baila_Baila_Baila.png' },
            { nombre: 'Dákiti', artista: 'Bad Bunny & Jhay Cortez', anio: 2020, imagen: 'https://upload.wikimedia.org/wikipedia/en/2/2e/Bad_Bunny_and_Jhay_Cortez_-_Dakiti.png' }
        ],
        electronica: [
            { nombre: 'Titanium', artista: 'David Guetta ft. Sia', anio: 2011, imagen: 'https://upload.wikimedia.org/wikipedia/en/6/6e/David_Guetta_-_Nothing_but_the_Beat.png' },
            { nombre: 'Animals', artista: 'Martin Garrix', anio: 2013, imagen: 'https://upload.wikimedia.org/wikipedia/en/7/7b/Martin_Garrix_-_Animals.png' },
            { nombre: 'Wake Me Up', artista: 'Avicii', anio: 2013, imagen: 'https://upload.wikimedia.org/wikipedia/en/0/02/Avicii_wake_me_up_single_cover.jpg' }
        ]
    };
    const lista = canciones[genero] || [];
    const contenedor = document.getElementById('canciones');
    contenedor.innerHTML = '';
    lista.forEach((c, idx) => {
        // Comentarios guardados por canción y usuario
        const key = `comentarios_${genero}_${idx}`;
        let comentarios = [];
        try {
            comentarios = JSON.parse(localStorage.getItem(key)) || [];
        } catch { comentarios = []; }
        contenedor.innerHTML += `
        <div class="song-card" data-key="${key}">
            <img src="${c.imagen}"
                 alt="Álbum de ${c.nombre}"
                 style="width:100%;height:180px;object-fit:cover;border-radius:10px;margin-bottom:0.7rem;box-shadow:0 0 12px #00f0ff55;"
                 loading="lazy"
                 onerror="this.onerror=null;this.src='https://via.placeholder.com/300x180/1a0033/ffffff?text=Sin+Imagen';">
            <div class="song-title">${c.nombre}</div>
            <div class="song-artist">${c.artista}</div>
            <div class="song-year">${c.anio}</div>
            ${edad > 18 ? `
            <div class="comentarios">
                <div class="comentarios-lista">
                    ${comentarios.map(com => `<div><b>${com.usuario}:</b> ${com.texto}</div>`).join('')}
                </div>
                <form class="comentario-form" autocomplete="off">
                    <input type="text" class="comentario-input" placeholder="Escribe un comentario..." maxlength="120" required>
                    <button type="submit">Comentar</button>
                </form>
            </div>
            ` : ''}
        </div>`;
    });
    // Agregar listeners a los formularios de comentarios si es mayor de edad
    if (edad > 18) {
        document.querySelectorAll('.comentario-form').forEach((form, idx) => {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                const input = form.querySelector('.comentario-input');
                const texto = input.value.trim();
                if (!texto) return;
                const card = form.closest('.song-card');
                const key = card.getAttribute('data-key');
                let comentarios = [];
                try {
                    comentarios = JSON.parse(localStorage.getItem(key)) || [];
                } catch { comentarios = []; }
                comentarios.push({ usuario: usuario, texto });
                localStorage.setItem(key, JSON.stringify(comentarios));
                // Mostrar el nuevo comentario
                const lista = card.querySelector('.comentarios-lista');
                lista.innerHTML += `<div><b>${usuario}:</b> ${texto}</div>`;
                input.value = '';
            });
        });
    }
}
