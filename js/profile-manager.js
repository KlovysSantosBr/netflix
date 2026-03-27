// profile-manager.js - Script para gerenciar perfis ativos

// Função para armazenar perfil ativo e redirecionar
function selectProfile(event) {
    // Previne comportamento padrão do link
    event.preventDefault();

    // Obtém o elemento do perfil clicado
    const profileLink = event.currentTarget;
    const profileDiv = profileLink.querySelector('.profile');
    const profileImg = profileDiv.querySelector('img');
    const profileName = profileDiv.querySelector('p').textContent;

    // Armazena no localStorage (preservando caminho relativo)
    const activeProfile = {
        name: profileName,
        image: profileImg.getAttribute('src')
    };

    localStorage.setItem('activeProfile', JSON.stringify(activeProfile));

    // Redireciona para o catálogo
    window.location.href = profileLink.href;
}

// Função para inicializar os event listeners dos perfis
function initProfileSelection() {
    const profileLinks = document.querySelectorAll('.profile-link');

    profileLinks.forEach(link => {
        link.addEventListener('click', selectProfile);
    });
}

// Inicializa quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', initProfileSelection);