document.addEventListener('DOMContentLoaded', function() {
    function aplicarTema() {
        if (localStorage.getItem('tema') === 'claro') {
            document.body.classList.add('theme-light');
        } else {
            document.body.classList.remove('theme-light');
        }
    }
    aplicarTema();

    window.addEventListener('storage', function(e) {
        if (e.key === 'tema') aplicarTema();
    });

    const perfiles = [
        { nombre: "Ana Torres", usuario: "ana_torres", img: "https://randomuser.me/api/portraits/women/44.jpg" },
        { nombre: "Carlos Ruiz", usuario: "carlitox", img: "https://randomuser.me/api/portraits/men/32.jpg" },
        { nombre: "Lucía Gómez", usuario: "lucia.gm", img: "https://randomuser.me/api/portraits/women/68.jpg" },
        { nombre: "Pedro Sánchez", usuario: "pedrosan", img: "https://randomuser.me/api/portraits/men/41.jpg" },
        { nombre: "Valentina Ríos", usuario: "valen_rios", img: "https://randomuser.me/api/portraits/women/12.jpg" },
        { nombre: "Juan Pablo", usuario: "jpablo", img: "https://randomuser.me/api/portraits/men/23.jpg" }
    ];
    let amigosGithub = JSON.parse(localStorage.getItem('amigosGithub') || '[]');
    let chats = JSON.parse(localStorage.getItem('chatsGithub') || '{}');
    let chatAmigo;
    const lista = document.getElementById('amigos-lista');
    const chatPanel = document.getElementById('chat-panel');
    const chatHeader = document.getElementById('chat-header');
    const chatMessages = document.getElementById('chat-messages');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const volverBtn = document.getElementById('volver-amigos');
    
    function renderAmigos() {
        if (!lista) return;
        lista.innerHTML = '';
        if (amigosGithub.length === 0) {
            lista.innerHTML = '<div style="text-align:center;color:#bbb;font-size:1.1rem;margin-top:2rem;">Añade amigos desde la sala de estar para chatear.</div>';
            return;
        }
        amigosGithub.forEach(usuario => {
            const perfil = perfiles.find(p => p.usuario === usuario);
            if (!perfil) return;
            const div = document.createElement('div');
            div.className = 'amigo-row';
            div.innerHTML = `
                <img src="${perfil.img}" alt="${perfil.nombre}" class="amigo-foto">
                <div class="amigo-info">
                    <div class="amigo-nombre">${perfil.nombre}</div>
                    <div class="amigo-usuario">@${perfil.usuario}</div>
                </div>
            `;
            div.onclick = () => openChat(perfil);
            lista.appendChild(div);
        });
    }
    
    renderAmigos();

    function openChat(amigo) {
        if (!lista || !chatPanel || !chatHeader) return;
        chatAmigo = amigo;
        lista.style.display = "none";
        chatPanel.style.display = "flex";
        chatHeader.textContent = `Bienvenido al chat con ${amigo.nombre} (@${amigo.usuario})`;
        renderChatMessages();
    }

    function renderChatMessages() {
        if (!chatMessages) return;
        chatMessages.innerHTML = "";
        const mensajes = (chats[chatAmigo.usuario] || []);
        mensajes.forEach(m => {
            const div = document.createElement('div');
            div.className = 'chat-message' + (m.de === 'yo' ? '' : ' amigo');
            div.textContent = m.texto;
            chatMessages.appendChild(div);
        });
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    if (chatForm) {
        chatForm.onsubmit = function(e) {
            e.preventDefault();
            const texto = chatInput.value.trim();
            if (!texto || !chatAmigo) return;
            if (!chats[chatAmigo.usuario]) chats[chatAmigo.usuario] = [];
            chats[chatAmigo.usuario].push({ de: 'yo', texto });
            localStorage.setItem('chatsGithub', JSON.stringify(chats));
            chatInput.value = "";
            renderChatMessages();
        };
    }

    if (volverBtn) {
        volverBtn.onclick = function() {
            chatPanel.style.display = "none";
            lista.style.display = "flex";
        };
    }
});