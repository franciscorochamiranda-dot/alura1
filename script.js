const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Configurações do canvas
canvas.width = 800;
canvas.height = 1000;

// Posição do mouse
let mouseX = canvas.width / 2;
let mouseY = canvas.height / 2;

// Cores originais da Mona Lisa
const cores = {
    pele: '#D4A373',
    pelemais: '#E8C4A0',
    cabelo: '#3D2817',
    olho: '#5C4033',
    branco: '#FFFAF0',
    boca: '#C67C7E',
    sombra: '#8B7355',
    verde: '#4A7C6E',
    azul: '#5B7C99'
};

// Event listener para rastrear movimento do mouse
document.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
});

function desenharMona() {
    // Limpar canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Fundo (paisagem ao fundo)
    desenharFundo();

    // Cabeça
    desenharCabeca();

    // Cabelo
    desenharCabelo();

    // Rosto
    desenharRosto();

    // Olhos com efeito din��mico
    desenharOlhos();

    // Nariz
    desenharNariz();

    // Boca (sorriso misterioso)
    desenharBoca();

    // Pescoço
    desenharPescoco();

    // Corpo e roupas
    desenharCorpo();
}

function desenharFundo() {
    // Céu gradiente
    const gradienteCeu = ctx.createLinearGradient(0, 0, 0, 400);
    gradienteCeu.addColorStop(0, '#87CEEB');
    gradienteCeu.addColorStop(1, '#B0E0E6');
    ctx.fillStyle = gradienteCeu;
    ctx.fillRect(0, 0, canvas.width, 400);

    // Terra/Paisagem
    ctx.fillStyle = cores.verde;
    ctx.fillRect(0, 400, canvas.width, canvas.height);

    // Linhas de paisagem
    ctx.strokeStyle = cores.azul;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 350);
    ctx.quadraticCurveTo(200, 320, 400, 350);
    ctx.quadraticCurveTo(600, 380, canvas.width, 350);
    ctx.stroke();
}

function desenharCabeca() {
    // Cabeça principal (círculo)
    ctx.fillStyle = cores.pele;
    ctx.beginPath();
    ctx.arc(400, 280, 140, 0, Math.PI * 2);
    ctx.fill();

    // Sombreado do lado
    ctx.fillStyle = cores.sombra;
    ctx.beginPath();
    ctx.arc(400, 280, 140, Math.PI * 0.7, Math.PI * 1.3);
    ctx.fill();
}

function desenharCabelo() {
    ctx.fillStyle = cores.cabelo;

    // Cabelo acima
    ctx.beginPath();
    ctx.ellipse(400, 200, 130, 90, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cabelo lateral esquerdo
    ctx.beginPath();
    ctx.moveTo(270, 280);
    ctx.quadraticCurveTo(250, 320, 280, 350);
    ctx.quadraticCurveTo(290, 330, 300, 300);
    ctx.fill();

    // Cabelo lateral direito
    ctx.beginPath();
    ctx.moveTo(530, 280);
    ctx.quadraticCurveTo(550, 320, 520, 350);
    ctx.quadraticCurveTo(510, 330, 500, 300);
    ctx.fill();
}

function desenharRosto() {
    // Aplicar luminosidade do rosto
    ctx.fillStyle = cores.pelemais;
    ctx.beginPath();
    ctx.ellipse(400, 300, 120, 130, 0, 0, Math.PI * 2);
    ctx.fill();
}

function desenharOlhos() {
    // Olho esquerdo
    desenharOlho(340, 260, mouseX, mouseY);
    
    // Olho direito
    desenharOlho(460, 260, mouseX, mouseY);
}

function desenharOlho(olhoX, olhoY, mouseX, mouseY) {
    const raioOlho = 18;
    const raioPupila = 10;

    // Branco do olho
    ctx.fillStyle = cores.branco;
    ctx.beginPath();
    ctx.arc(olhoX, olhoY, raioOlho, 0, Math.PI * 2);
    ctx.fill();

    // Contorno do olho
    ctx.strokeStyle = cores.sombra;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Cálculo da posição da pupila (olho que acompanha o mouse)
    const angulo = Math.atan2(mouseY - olhoY, mouseX - olhoX);
    const distancia = 8; // Distância da pupila em relação ao centro
    
    const pupilaCentroX = olhoX + Math.cos(angulo) * distancia;
    const pupilaCentroY = olhoY + Math.sin(angulo) * distancia;

    // Pupila
    ctx.fillStyle = cores.olho;
    ctx.beginPath();
    ctx.arc(pupilaCentroX, pupilaCentroY, raioPupila, 0, Math.PI * 2);
    ctx.fill();

    // Brilho no olho
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.beginPath();
    ctx.arc(pupilaCentroX - 3, pupilaCentroY - 3, 4, 0, Math.PI * 2);
    ctx.fill();

    // Sombreado das pálpebras
    ctx.fillStyle = cores.sombra;
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.ellipse(olhoX, olhoY - raioOlho, raioOlho, 6, 0, 0, Math.PI);
    ctx.fill();
    ctx.globalAlpha = 1.0;
}

function desenharNariz() {
    ctx.fillStyle = cores.sombra;
    ctx.globalAlpha = 0.4;

    // Asa do nariz esquerda
    ctx.beginPath();
    ctx.moveTo(400, 290);
    ctx.quadraticCurveTo(385, 310, 390, 325);
    ctx.lineTo(400, 320);
    ctx.fill();

    // Asa do nariz direita
    ctx.beginPath();
    ctx.moveTo(400, 290);
    ctx.quadraticCurveTo(415, 310, 410, 325);
    ctx.lineTo(400, 320);
    ctx.fill();

    ctx.globalAlpha = 1.0;
}

function desenharBoca() {
    // Sorriso misterioso
    ctx.strokeStyle = cores.boca;
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    // Curva superior do sorriso
    ctx.moveTo(340, 360);
    ctx.quadraticCurveTo(400, 385, 460, 360);
    ctx.stroke();

    // Preenchimento sutil
    ctx.fillStyle = cores.boca;
    ctx.globalAlpha = 0.2;
    ctx.beginPath();
    ctx.moveTo(340, 360);
    ctx.quadraticCurveTo(400, 385, 460, 360);
    ctx.quadraticCurveTo(400, 370, 340, 360);
    ctx.fill();
    ctx.globalAlpha = 1.0;
}

function desenharPescoco() {
    ctx.fillStyle = cores.pele;
    ctx.beginPath();
    ctx.moveTo(360, 400);
    ctx.lineTo(380, 480);
    ctx.lineTo(420, 480);
    ctx.lineTo(440, 400);
    ctx.fill();

    // Sombreado do pescoço
    ctx.fillStyle = cores.sombra;
    ctx.globalAlpha = 0.2;
    ctx.beginPath();
    ctx.moveTo(420, 400);
    ctx.lineTo(440, 480);
    ctx.lineTo(425, 480);
    ctx.lineTo(410, 400);
    ctx.fill();
    ctx.globalAlpha = 1.0;
}

function desenharCorpo() {
    // Ombros
    ctx.fillStyle = '#8B4513'; // Marrom das roupas
    ctx.beginPath();
    ctx.moveTo(300, 480);
    ctx.lineTo(500, 480);
    ctx.quadraticCurveTo(520, 580, 500, 680);
    ctx.lineTo(300, 680);
    ctx.quadraticCurveTo(280, 580, 300, 480);
    ctx.fill();

    // Detalhe de tecido
    ctx.strokeStyle = '#6B3410';
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.moveTo(320, 500);
    ctx.quadraticCurveTo(400, 550, 480, 500);
    ctx.stroke();
    ctx.globalAlpha = 1.0;

    // Mãos
    desenharMaos();
}

function desenharMaos() {
    // Mão esquerda
    ctx.fillStyle = cores.pele;
    ctx.beginPath();
    ctx.ellipse(300, 600, 35, 50, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Mão direita
    ctx.fillStyle = cores.pele;
    ctx.beginPath();
    ctx.ellipse(500, 600, 35, 50, 0.2, 0, Math.PI * 2);
    ctx.fill();
}

// Animação contínua
function animar() {
    desenharMona();
    requestAnimationFrame(animar);
}

// Iniciar animação
animar();
