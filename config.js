// CONFIGURAÇÕES EDITÁVEIS PELO PROFESSOR
const GAME_CONFIG = {
    // Configurações de Tempo
    TOTAL_TIME: 50 * 60, // 50 minutos em segundos
    PHASE_TIMES: [8 * 60, 12 * 60, 10 * 60, 8 * 60, 12 * 60], // Tempos por fase
    
    // Configurações de Pontuação
    BASE_SCORE_PER_PHASE: 200,
    MAX_TIME_BONUS: 500,
    
    // Configurações de Jogo
    MAX_ATTEMPTS: 1,
    QUESTIONS_PER_PHASE: 4,
    
    // Conteúdo Educacional - EDITÁVEL
    QUESTIONS: {
        // Fase 1 - Revolução de 1930
        phase1: [
            {
                question: "Documento 1: Manifesto da Aliança Liberal (1929). Qual a principal crítica apresentada?",
                options: [
                    "A Aliança Liberal defendia a manutenção da política dos governadores",
                    "O movimento criticava o coronelismo e o federalismo oligárquico",
                    "A Revolução de 1930 foi um movimento para fortalecer o setor cafeeiro"
                ],
                correct: 1,
                explanation: "A Aliança Liberal criticava o sistema oligárquico da República Velha, especialmente o domínio de São Paulo e Minas Gerais."
            },
            {
                question: "Qual foi o principal fator econômico que contribuiu para a crise da República Velha?",
                options: [
                    "Superprodução cafeeira e crise da Bolsa de Nova York em 1929",
                    "Industrialização acelerada do país",
                    "Expansão da indústria automobilística"
                ],
                correct: 0,
                explanation: "A crise do café, agravada pela Quebra da Bolsa de 1929, foi fundamental para desestabilizar a República Velha."
            }
            // Adicione mais questões aqui...
        ]
        // Adicione as outras fases...
    },
    
    // Textos e Conteúdo - EDITÁVEL
    TEXTS: {
        gameTitle: "Escape Room: O Enigma Vargas",
        gameSubtitle: "3º Ano Ensino Médio - Era Vargas (1930-1945)",
        missionBrief: "Ano: 1943. Você é um jornalista investigativo preso pelo DIP. Para conseguir sua liberdade, precisa provar que compreende as complexidades do governo Vargas.",
        
        phases: {
            1: {
                title: "FASE 1: A Revolução de 1930",
                mission: "Decifrar o Manifesto Revolucionário",
                description: "Analise os documentos da Aliança Liberal e identifique as principais críticas à República do Café-com-Leite."
            },
            2: {
                title: "FASE 2: O Estado Novo",
                mission: "Encontrar as Contradições do Regime", 
                description: "Analise a propaganda getulista e identifique a diferença entre o discurso oficial e a realidade do autoritarismo."
            }
            // Adicione outras fases...
        }
    }
};

// Função para atualizar configurações
function updateConfig(newConfig) {
    Object.assign(GAME_CONFIG, newConfig);
    localStorage.setItem('vargasEscapeGameConfig', JSON.stringify(GAME_CONFIG));
}

// Carregar configurações salvas
function loadSavedConfig() {
    const saved = localStorage.getItem('vargasEscapeGameConfig');
    if (saved) {
        Object.assign(GAME_CONFIG, JSON.parse(saved));
    }
}

// Inicializar configurações
loadSavedConfig();