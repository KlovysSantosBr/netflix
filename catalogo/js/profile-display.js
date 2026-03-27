// profile-display.js - Script para exibir perfil ativo no catálogo

// Função para carregar e exibir o perfil ativo
function loadActiveProfile() {
    const activeProfile = localStorage.getItem('activeProfile');

    if (activeProfile) {
        const profile = JSON.parse(activeProfile);

        // Atualiza o nome do perfil
        const profileNameLink = document.querySelector('.kids-link');
        if (profileNameLink) {
            profileNameLink.textContent = profile.name;
        }

        // Atualiza a imagem do perfil
        const profileImg = document.querySelector('.profile-icon');
        if (profileImg) {
            profileImg.src = profile.image;
            profileImg.alt = `Perfil ${profile.name}`;
        }
    }
}

// Inicializa quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', loadActiveProfile);