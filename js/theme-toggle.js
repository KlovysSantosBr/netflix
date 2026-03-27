// theme-toggle.js - Script para alternar entre dark e light mode

// Função para alternar o tema
function toggleTheme() {
    const body = document.body;
    const toggleButton = document.getElementById('theme-toggle');
    const currentTheme = body.classList.contains('light-mode') ? 'light' : 'dark';

    if (currentTheme === 'dark') {
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
        toggleButton.textContent = '☀️'; // Ícone para light mode
    } else {
        body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
        toggleButton.textContent = '🌙'; // Ícone para dark mode
    }
}

// Função para aplicar o tema salvo no localStorage
function applySavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    const toggleButton = document.getElementById('theme-toggle');

    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        toggleButton.textContent = '☀️';
    } else {
        document.body.classList.remove('light-mode');
        toggleButton.textContent = '🌙';
    }
}

// Event listener para o botão de toggle
document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.getElementById('theme-toggle');
    if (toggleButton) {
        toggleButton.addEventListener('click', toggleTheme);
    }

    // Aplicar tema salvo ao carregar a página
    applySavedTheme();
});