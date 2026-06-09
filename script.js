// ==========================================
// FAQ ACCORDION (PERGUNTAS FREQUENTES)
// ==========================================
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const isActive = item.classList.contains('active');
        
        // Fecha todos os outros FAQs abertos para evitar poluição visual
        document.querySelectorAll('.faq-item').forEach(otherItem => {
            otherItem.classList.remove('active');
            otherItem.querySelector('.faq-icon').textContent = '+';
        });

        if (!isActive) {
            item.classList.add('active');
            question.querySelector('.faq-icon').textContent = '-';
        }
    });
});

// ==========================================
// TIMER REGRESSIVO DE ESCASSEZ (15 MINUTOS)
// ==========================================
const timerElement = document.getElementById('timer');
if (timerElement) {
    let duration = 15 * 60; // 15 minutos em segundos
    const startTimer = () => {
        setInterval(() => {
            let minutes = Math.floor(duration / 60);
            let seconds = duration % 60;
            minutes = minutes < 10 ? '0' + minutes : minutes;
            seconds = seconds < 10 ? '0' + seconds : seconds;
            timerElement.textContent = `${minutes}:${seconds}`;
            if (--duration < 0) {
                duration = 15 * 60; // Reinicia para simulação contínua (comum em CRO)
            }
        }, 1000);
    };
    startTimer();
}

// ==========================================
// BARRA DE PROGRESSO DE LEITURA
// ==========================================
const progressBar = document.getElementById('progressBar');
if (progressBar) {
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ==========================================
// MODO ESCURO / MODO CLARO (DARK MODE TOGGLE)
// ==========================================
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    const currentTheme = localStorage.getItem('theme');
    
    // Aplica o tema salvo anteriormente
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        let theme = 'light';
        if (document.body.classList.contains('dark-theme')) {
            theme = 'dark';
        }
        localStorage.setItem('theme', theme);
    });
}

// ==========================================
// SIMULADOR GLICÊMICO INTERATIVO (SVG)
// ==========================================
const glycemicCurve = document.getElementById('glycemicCurve');
const simulatorInfo = document.getElementById('simulatorInfo');
const btnTradicional = document.getElementById('btnTradicional');
const btnGuia = document.getElementById('btnGuia');

window.simulate = (type) => {
    if (!glycemicCurve || !simulatorInfo) return;

    if (type === 'tradicional') {
        btnTradicional.classList.add('active');
        btnGuia.classList.remove('active');
        
        // Desenha curva com pico alto (cor vermelha/laranja)
        glycemicCurve.setAttribute('d', 'M 0 160 Q 125 10 250 80 T 500 160');
        glycemicCurve.setAttribute('stroke', '#E06B43');
        
        // Atualiza informações
        simulatorInfo.innerHTML = `
            <h3 class="info-title text-danger">⚠️ Pico Glicêmico Alarmante!</h3>
            <p class="info-desc">Composto por: Pão francês refinado, margarina, café com açúcar branco e suco de laranja coado.</p>
            <ul class="info-effects">
                <li>❌ Sobrecarga rápida e violenta no pâncreas.</li>
                <li>❌ Cansaço e fadiga extrema 1 hora após o consumo.</li>
                <li>❌ Fome oculta e desejo incontrolável por mais doces.</li>
            </ul>
        `;
    } else {
        btnGuia.classList.add('active');
        btnTradicional.classList.remove('active');
        
        // Desenha curva suave e estável (cor verde saudável)
        glycemicCurve.setAttribute('d', 'M 0 160 Q 125 130 250 140 T 500 160');
        glycemicCurve.setAttribute('stroke', '#2A5C43');
        
        // Atualiza informações
        simulatorInfo.innerHTML = `
            <h3 class="info-title text-success">✅ Curva Glicêmica Estável!</h3>
            <p class="info-desc">Composto por: Ovos mexidos na manteiga, torrada integral e café preto sem açúcar (ou adoçante natural).</p>
            <ul class="info-effects">
                <li>✔️ Absorção lenta e liberação gradual de energia.</li>
                <li>✔️ Saciedade prolongada por mais de 3 horas.</li>
                <li>✔️ Sem picos de insulina: protege e resguarda seu pâncreas.</li>
            </ul>
        `;
    }
};

// Inicializa o simulador padrão como tradicional
if (glycemicCurve && btnTradicional) {
    window.simulate('tradicional');
}

// ==========================================
// QUIZ PERSONALIZADO (GAMIFICAÇÃO)
// ==========================================
let quizAnswers = {};

window.nextQuestion = (currentStep, answer) => {
    quizAnswers[`step${currentStep}`] = answer;
    const currentEl = document.getElementById(`step${currentStep}`);
    const nextEl = document.getElementById(`step${currentStep + 1}`);
    
    if (currentEl) currentEl.classList.remove('active');
    if (nextEl) nextEl.classList.add('active');
};

window.finishQuiz = (answer) => {
    quizAnswers['step3'] = answer;
    const step3El = document.getElementById('step3');
    const resultEl = document.getElementById('quizResult');
    const resultProfileText = document.getElementById('resultProfileText');
    
    if (step3El) step3El.classList.remove('active');
    
    // Calcula o perfil do usuário
    let profile = "";
    let category = "";
    
    if (quizAnswers.step1 === 'Doces / Sobremesas') {
        profile = "Formiguinha Saudável 🍰";
        category = "Doces e Sobremesas Fit (Zero Açúcar)";
    } else if (quizAnswers.step1 === 'Café da Manhã / Lanche') {
        profile = "Prático da Manhã 🍳";
        category = "Cafés da Manhã e Lanches Rápidos";
    } else {
        profile = "Clássico da Família 🍲";
        category = "Almoços e Jantares Completos";
    }

    if (resultProfileText) {
        resultProfileText.innerHTML = `
            Seu Perfil: <strong>${profile}</strong><br>
            Identificamos que o seu principal foco deve ser a categoria de <strong>${category}</strong>.
        `;
    }
    
    if (resultEl) resultEl.classList.add('active');
};

// ==========================================
// TOAST DE PROVA SOCIAL DINÂMICA (COMPRAS)
// ==========================================
const toast = document.getElementById('liveToast');
const toastUser = document.getElementById('toastUser');
const toastCity = document.getElementById('toastCity');

if (toast && toastUser && toastCity) {
    const buyers = [
        { name: "Maria do Carmo S.", city: "Belo Horizonte - MG" },
        { name: "Carlos Alberto F.", city: "Curitiba - PR" },
        { name: "Juliana Silva K.", city: "São Paulo - SP" },
        { name: "Tereza Souza M.", city: "Recife - PE" },
        { name: "Marcos Vinícius G.", city: "Goiânia - GO" },
        { name: "Helena Ramos P.", city: "Rio de Janeiro - RJ" }
    ];

    let buyerIndex = 0;
    const showToast = () => {
        const currentBuyer = buyers[buyerIndex];
        toastUser.textContent = currentBuyer.name;
        toastCity.textContent = currentBuyer.city;
        
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000); // Fica visível por 4 segundos

        buyerIndex = (buyerIndex + 1) % buyers.length;
    };

    // Inicia a prova social após 8 segundos e roda a cada 18 segundos
    setTimeout(() => {
        showToast();
        setInterval(showToast, 18000);
    }, 8000);
}
