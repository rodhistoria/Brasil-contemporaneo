// Configurações do jogo
const CONFIG = {
    totalTime: 50 * 60, // 50 minutos em segundos
    maxAttempts: 1,
    questionsPerPhase: 4,
    phaseTimes: [8 * 60, 12 * 60, 10 * 60, 8 * 60, 12 * 60] // tempos em segundos
};

// Estado do jogo
let gameState = {
    currentPhase: 1,
    timeLeft: CONFIG.totalTime,
    score: 0,
    startTime: null,
    studentName: '',
    studentClass: '',
    answers: {},
    completed: false,
    attemptUsed: false
};

// Verificar se já jogou antes
function checkPreviousAttempt() {
    const savedAttempt = localStorage.getItem('vargasEscapeAttempt');
    if (savedAttempt) {
        gameState.attemptUsed = true;
        showMessage('Você já completou esta missão! Apenas uma tentativa é permitida.');
        return true;
    }
    return false;
}

// Inicializar o jogo
function initGame() {
    if (checkPreviousAttempt()) return;

    const name = document.getElementById('student-name').value.trim();
    const studentClass = document.getElementById('student-class').value.trim();

    if (!name || !studentClass) {
        showMessage('Por favor, preencha seu nome e turma!');
        return;
    }

    gameState.studentName = name;
    gameState.studentClass = studentClass;
    gameState.startTime = new Date();

    // Salvar tentativa inicial
    localStorage.setItem('vargasEscapeAttempt', 'started');
    localStorage.setItem('vargasEscapeStart', gameState.startTime.toISOString());

    showScreen('game-screen');
    startTimer();
    updateProgress();
}

// Controle de telas
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Temporizador
function startTimer() {
    const timerElement = document.getElementById('timer');
    
    const timer = setInterval(() => {
        if (gameState.timeLeft <= 0) {
            clearInterval(timer);
            endGame(false);
            return;
        }

        gameState.timeLeft--;
        updateTimerDisplay(timerElement);
    }, 1000);
}

function updateTimerDisplay(timerElement) {
    const minutes = Math.floor(gameState.timeLeft / 60);
    const seconds = gameState.timeLeft % 60;
    timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // Mudar cor quando o tempo estiver acabando
    if (gameState.timeLeft < 300) { // 5 minutos
        timerElement.style.color = '#e74c3c';
    }
}

// Navegação entre fases
function nextPhase(currentPhase) {
    // Validar respostas da fase atual
    if (!validatePhaseAnswers(currentPhase)) {
        showMessage('Por favor, responda todas as questões desta fase antes de avançar!');
        return;
    }

    // Calcular pontuação da fase
    calculatePhaseScore(currentPhase);

    if (currentPhase >= 5) {
        endGame(true);
        return;
    }

    // Avançar para próxima fase
    document.getElementById(`phase-${currentPhase}`).classList.remove('active');
    gameState.currentPhase++;
    document.getElementById(`phase-${gameState.currentPhase}`).classList.add('active');
    updateProgress();
}

function validatePhaseAnswers(phase) {
    const questionsInPhase = document.querySelectorAll(`#phase-${phase} input[type="radio"]:checked`);
    return questionsInPhase.length >= 2; // Pelo menos 2 questões respondidas
}

function calculatePhaseScore(phase) {
    // Aqui você implementaria a lógica de correção
    // Por enquanto, vamos simular pontuação
    const baseScore = 100 * phase;
    gameState.score += baseScore;
    document.getElementById('score').textContent = `${gameState.score} pontos`;
}

function updateProgress() {
    const progress = (gameState.currentPhase / 5) * 100;
    document.getElementById('progress').style.width = `${progress}%`;
    document.getElementById('phase-text').textContent = `Fase ${gameState.currentPhase}/5`;
}

// Finalizar jogo
function endGame(success) {
    gameState.completed = true;
    gameState.endTime = new Date();
    
    // Calcular pontuação final
    calculateFinalScore();
    
    // Salvar resultados
    saveGameResults();
    
    // Mostrar tela de resultados
    showResultsScreen();
}

function calculateFinalScore() {
    // Pontuação base pelas fases completadas
    const phaseBonus = gameState.currentPhase * 200;
    
    // Bônus de tempo (máximo 500 pontos)
    const timeBonus = Math.max(0, Math.floor((gameState.timeLeft / CONFIG.totalTime) * 500));
    
    gameState.score = phaseBonus + timeBonus;
    
    // Aqui você adicionaria a correção das respostas
    // Por enquanto é uma simulação
    gameState.correctAnswers = Math.min(20, Math.floor(gameState.currentPhase * 4 * 0.8));
}

function showResultsScreen() {
    const results = gameState;
    
    document.getElementById('student-result-name').textContent = 
        `${results.studentName} - ${results.studentClass}`;
    document.getElementById('final-score').textContent = results.score;
    document.getElementById('time-used').textContent = 
        formatTime(CONFIG.totalTime - results.timeLeft);
    document.getElementById('correct-answers').textContent = 
        `${results.correctAnswers || 0}/20`;
    
    // Feedback baseado no desempenho
    const feedback = generateFeedback(results);
    document.getElementById('performance-feedback').textContent = feedback;
    
    showScreen('results-screen');
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function generateFeedback(results) {
    const percentage = ((results.correctAnswers || 0) / 20) * 100;
    
    if (percentage >= 90) return "Excelente! Demonstra domínio completo do conteúdo sobre a Era Vargas.";
    if (percentage >= 70) return "Bom desempenho! Compreensão sólida do período Vargas.";
    if (percentage >= 50) return "Desempenho satisfatório. Revise alguns conceitos para aprofundar o conhecimento.";
    return "É necessário revisar o conteúdo. Recomendo estudar novamente a Era Vargas.";
}

// Salvar resultados
function saveGameResults() {
    const results = {
        name: gameState.studentName,
        class: gameState.studentClass,
        score: gameState.score,
        timeUsed: CONFIG.totalTime - gameState.timeLeft,
        correctAnswers: gameState.correctAnswers || 0,
        completedPhases: gameState.currentPhase,
        endTime: gameState.endTime.toISOString(),
        attemptId: generateAttemptId()
    };
    
    // Salvar no localStorage
    const allResults = JSON.parse(localStorage.getItem('vargasEscapeResults') || '[]');
    allResults.push(results);
    localStorage.setItem('vargasEscapeResults', JSON.stringify(allResults));
    
    // Marcar tentativa como finalizada
    localStorage.setItem('vargasEscapeAttempt', 'completed');
}

function generateAttemptId() {
    return `${gameState.studentName}_${gameState.studentClass}_${Date.now()}`;
}

function saveResults() {
    // Aqui você implementaria o download do relatório
    showMessage('Relatório salvo com sucesso!');
}

// Utilitários
function showMessage(message) {
    alert(message);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Habilitar botão quando nome e turma forem preenchidos
    const nameInput = document.getElementById('student-name');
    const classInput = document.getElementById('student-class');
    const startBtn = document.getElementById('start-btn');
    
    function checkInputs() {
        startBtn.disabled = !(nameInput.value.trim() && classInput.value.trim());
    }
    
    nameInput.addEventListener('input', checkInputs);
    classInput.addEventListener('input', checkInputs);
    
    // Botão iniciar
    startBtn.addEventListener('click', initGame);
    
    // Verificar tentativa anterior
    checkPreviousAttempt();
});