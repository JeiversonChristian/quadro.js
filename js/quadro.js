/* --- js/quadro.js --- */

// Importa as ferramentas do nosso arquivo de configuração
import { database, ref, push, onChildAdded } from '../js/firebase-config.js';

// Elementos do DOM
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('colorPicker');
const roomDisplay = document.getElementById('roomID');

// Pega o ID da sala da URL
const params = new URLSearchParams(window.location.search);
const roomID = params.get('sala') || 'sala-padrao';
roomDisplay.innerText = roomID;

// Configuração do desenho
let isDrawing = false;
let lastX = 0;
let lastY = 0;
let currentColor = '#000000';

// --- Ajuste de Resolução (Importante para telas retina/celular) ---
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas(); // Chama uma vez ao iniciar

// --- Lógica de Desenho Local ---

function startDrawing(e) {
    isDrawing = true;
    // Pega posição do mouse ou do toque
    [lastX, lastY] = getPos(e);
}

function stopDrawing() {
    isDrawing = false;
}

function draw(e) {
    if (!isDrawing) return;

    e.preventDefault(); // Impede a tela de rolar no celular

    const [currentX, currentY] = getPos(e);

    // 1. Desenha na sua tela imediatamente (para não ter atraso)
    drawLine(lastX, lastY, currentX, currentY, colorPicker.value);

    // 2. Envia para o Firebase para o aluno ver
    saveLineToFirebase(lastX, lastY, currentX, currentY, colorPicker.value);

    // Atualiza a última posição
    [lastX, lastY] = [currentX, currentY];
}

// Função auxiliar para pegar posição X,Y (Mouse ou Touch)
function getPos(e) {
    if (e.touches) {
        return [e.touches[0].clientX, e.touches[0].clientY];
    }
    return [e.clientX, e.clientY];
}

// --- Funções de Renderização ---

// Função pura que apenas desenha uma linha no canvas
function drawLine(x0, y0, x1, y1, color) {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2; // Espessura do traço
    ctx.lineCap = 'round'; // Ponta arredondada
    ctx.stroke();
    ctx.closePath();
}

// Event Listeners (Mouse e Touch)
canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseout', stopDrawing);

// Suporte Mobile
canvas.addEventListener('touchstart', startDrawing);
canvas.addEventListener('touchmove', draw);
canvas.addEventListener('touchend', stopDrawing);


// --- Integração com Firebase ---

// Referência ao banco de dados desta sala específica
const linesRef = ref(database, `salas/${roomID}/linhas`);

// Envia dados
function saveLineToFirebase(x0, y0, x1, y1, color) {
    // Normalizamos as coordenadas (0 a 1) para funcionar em telas de tamanhos diferentes
    // Ex: Se x é 500 numa tela de 1000, salvamos 0.5
    const w = canvas.width;
    const h = canvas.height;
    
    push(linesRef, {
        x0: x0 / w,
        y0: y0 / h,
        x1: x1 / w,
        y1: y1 / h,
        color: color
    });
}

// Recebe dados (Ouve novos traços chegando)
onChildAdded(linesRef, (data) => {
    const line = data.val();
    
    // Converte de volta da porcentagem (0.5) para pixels reais da tela
    const w = canvas.width;
    const h = canvas.height;
    
    // Desenha o traço que veio do banco
    drawLine(
        line.x0 * w, 
        line.y0 * h, 
        line.x1 * w, 
        line.y1 * h, 
        line.color
    );
});