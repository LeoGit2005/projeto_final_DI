// --- Autenticação ---
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    window.location.href = 'principal-acervo.html';
});

function simulateBiometrics() {
    alert("Biometria reconhecida com sucesso!");
    window.location.href = 'principal-acervo.html';
}

function logout() {
    window.location.href = 'index.html';
}

function toggleUserPanel() {
    const panel = document.getElementById('userPanel');
    panel.classList.toggle('hidden');
}

// --- Propagandas Rotativas ---
const ads = [
    "Promoção do mês: Ganhe 1 mês grátis ao indicar um amigo!",
    "Novidade: Nova edição de revista científica!",
    "Horário de funcionamento ampliado para o verão!"
];
let currentAd = 0;
setInterval(() => {
    const adTextEl = document.getElementById('adText');
    if (adTextEl) {
        currentAd = (currentAd + 1) % ads.length;
        adTextEl.innerText = ads[currentAd];
    }
}, 5000);

// --- Interatividade dos Cards ---
function selectService(serviceName) {
    alert(`Você selecionou a categoria: ${serviceName}.`);
    const select = document.getElementById('serviceSelect');
    if(select) {
        select.value = serviceName;
        updateSubcategories();
    }
}

// --- Agendamentos / Redirecionamento de Pesquisa ---
function handleBooking(event) {
    event.preventDefault();
    const category = document.getElementById('serviceSelect').value;
    const subcategory = document.getElementById('subcategorySelect').value;
    const date = document.getElementById('bookingDate').value;
    
    if (!date) {
        alert("Por favor, selecione uma data.");
        return;
    }

    // Mapeia as categorias para seus respectivos arquivos de catálogo
    const pages = {
        'Livro': 'catalogo-livro.html',
        'Revista': 'catalogo-revista.html',
        'Artigo': 'catalogo-artigo.html'
    };

    // Redireciona passando a subcategoria e a data via URL (Query Params) para futura expansão, se desejar
    if (pages[category]) {
        window.location.href = `${pages[category]}?sub=${encodeURIComponent(subcategory)}&data=${date}`;
    } else {
        alert("Categoria não encontrada.");
    }
}

// --- Mensagens para a Secretaria ---
function handleMessage(event) {
    event.preventDefault();
    alert("Sua mensagem foi enviada com sucesso. Retornaremos em breve!");
    document.getElementById('contactForm').reset();
}

// --- Acessibilidade ---
function toggleTheme() {
    document.body.classList.toggle('light-mode');

    if (document.body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light');
    } else {
        localStorage.setItem('theme', 'dark');
    }
}

function toggleColorblindMode() {
    // Alternância de paleta utilizando propriedades tailwind ou classes
    document.body.classList.toggle('colorblind-mode');
    alert("Modo para daltonismo ativado/desativado (Simulado).");
}

function toggleTextToSpeech() {
    const msg = "Funcionalidade de leitor de tela ativada. Bem-vindo à Biblioteca Academia. Acesse os mais diversos livros, revistas e artigos que temos a oferecer.";
    if ('speechSynthesis' in window) {
        const speech = new SpeechSynthesisUtterance(msg);
        speech.lang = 'pt-BR';
        window.speechSynthesis.speak(speech);
    } else {
        alert("Navegador não suporta leitura de tela nativa.");
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    }
});

// --- Atualização para Seleção de Subcategorias ---
const subcategories = {
    Livro: [
        "Fantasia",
        "Ação e Aventura",
        "Ficção Científica",
        "Romance",
        "Terror",
        "Biografia"
    ],

    Revista: [
        "Esportes e Lazer",
        "Artes e Cultura",
        "Ciência e Tecnologia",
        "Saúde",
        "Educação"
    ],

    Artigo: [
        "Original",
        "Revisão",
        "Divulgação",
        "Acadêmico",
        "Científico",
        "Técnico"
    ]
};

function updateSubcategories() {

    const category =
        document.getElementById("serviceSelect").value;

    const subcategorySelect =
        document.getElementById("subcategorySelect");

    subcategorySelect.innerHTML = "";

    subcategories[category].forEach(item => {

        const option = document.createElement("option");

        option.value = item;
        option.textContent = item;

        subcategorySelect.appendChild(option);
    });
}

document.addEventListener("DOMContentLoaded", () => {

    const categorySelect =
        document.getElementById("serviceSelect");

    if(categorySelect){

        updateSubcategories();

        categorySelect.addEventListener(
            "change",
            updateSubcategories
        );
    }
});