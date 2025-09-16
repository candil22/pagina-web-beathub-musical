document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('tema') === 'claro') {
        document.body.classList.add('theme-light');
    }
    const perfilForm = document.getElementById('perfil-form');
    if (!perfilForm) return;
    const perfilData = JSON.parse(localStorage.getItem('perfilData') || '{}');
    if (perfilData.nombre) perfilForm.nombre.value = perfilData.nombre;
    if (perfilData.fecha) perfilForm.fecha.value = perfilData.fecha;
    if (perfilData.descripcion) perfilForm.descripcion.value = perfilData.descripcion;
    if (perfilData.foto) {
        document.getElementById('img-perfil').src = perfilData.foto;
    }
    perfilForm.foto.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(ev) {
                document.getElementById('img-perfil').src = ev.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
    perfilForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const nombre = perfilForm.nombre.value;
        const fecha = perfilForm.fecha.value;
        const descripcion = perfilForm.descripcion.value;
        let foto = document.getElementById('img-perfil').src;
        if (foto.includes('default-profile.png')) foto = '';
        localStorage.setItem('perfilData', JSON.stringify({ nombre, fecha, descripcion, foto }));
    });
});