/* --- js/index.js --- */

document.addEventListener('DOMContentLoaded', () => {
    const btnCreate = document.getElementById('btnCreate');
    const roomNameInput = document.getElementById('roomName');

    btnCreate.addEventListener('click', () => {
        const roomName = roomNameInput.value.trim();
        
        if (roomName) {
            // Redireciona para a página do quadro com o parâmetro da sala
            // Como estamos na raiz, o caminho é pages/quadro.html
            window.location.href = `pages/quadro.html?sala=${roomName}`;
        } else {
            // Se não digitar nada, gera um ID aleatório
            const randomId = Math.random().toString(36).substring(2, 8);
            window.location.href = `pages/quadro.html?sala=${randomId}`;
        }
    });
});