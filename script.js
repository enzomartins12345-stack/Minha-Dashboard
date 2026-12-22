// Selecionando elementos do DOM
const climaContainer = document.getElementById('clima-conteudo');
const cepContainer = document.getElementById('cep-conteudo');
const feriadosContainer = document.getElementById('feriados-conteudo');
const dddContainer = document.getElementById('ddd-conteudo');
const conversorContainer = document.getElementById('conversor-conteudo');

const btnAtualizar = document.getElementById('btn-atualizar');
const btnBuscarCep = document.getElementById('btn-buscar-cep');
const btnBuscarFeriados = document.getElementById('btn-buscar-feriados');
const btnBuscarDdd = document.getElementById('btn-buscar-ddd');
const btnConverter = document.getElementById('btn-converter');
const btnTema = document.getElementById('btn-tema');

const inputCep = document.getElementById('input-cep');
const inputAnoFeriados = document.getElementById('input-ano-feriados');
const inputDdd = document.getElementById('input-ddd');
const inputValorMoeda = document.getElementById('input-valor-moeda');
const moedaOrigem = document.getElementById('moeda-origem');
const moedaDestino = document.getElementById('moeda-destino');

// ==========================================
// 1. CONTROLE DE TEMA (DARK MODE + LOCALSTORAGE)
// ==========================================
function alternarTema() {
    // Alterna a classe 'dark-mode' no elemento <body>
    document.body.classList.toggle('dark-mode');

    // Verifica se o modo escuro ficou ativo
    const isDark = document.body.classList.contains('dark-mode');

    // Atualiza o texto do botão e salva a escolha no navegador
    btnTema.textContent = isDark ? '☀️ Modo Claro' : '🌙 Modo Escuro';
    localStorage.setItem('temaPreferido', isDark ? 'escuro' : 'claro');
}

function carregarTemaSalvo() {
    const temaSalvo = localStorage.getItem('temaPreferido');
    if (temaSalvo === 'escuro') {
        document.body.classList.add('dark-mode');
        btnTema.textContent = '☀️ Modo Claro';
    }
}

// ==========================================
// 2. FUNÇÃO ASSÍNCRONA PARA BUSCAR CLIMA
// ==========================================
async function carregarClima() {
    climaContainer.innerHTML = '<p class="loading">Buscando dados meteorológicos...</p>';

    // Coordenadas de Goiânia-GO (podem ser alteradas pelos alunos)
    const lat = -16.6869;
    const lon = -49.2648;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    try {
        // Faz a requisição HTTP e aguarda a resposta
        const resposta = await fetch(url);

        // Verifica se a resposta da rede foi bem-sucedida
        if (!resposta.ok) {
            throw new Error('Erro ao conectar com o servidor de clima.');
        }

        // Converte o corpo da resposta para JSON
        const dados = await resposta.json();
        const clima = dados.current_weather;

        if (!clima) {
            throw new Error('Não foi possível encontrar os dados do clima.');
        }

        // Atualiza o HTML dinamicamente com Template Strings
        climaContainer.innerHTML = `
            <p><strong>Temperatura:</strong> ${clima.temperature}°C</p>
            <p><strong>Velocidade do Vento:</strong> ${clima.windspeed} km/h</p>
            <p><small>Atualizado em: ${new Date().toLocaleTimeString('pt-BR')}</small></p>
        `;
    } catch (erro) {
        climaContainer.innerHTML = `<p class="erro">Falha: ${erro.message}</p>`;
    }
}

// ==========================================
// 3. FUNÇÃO ASSÍNCRONA PARA BUSCAR CEP
// ==========================================
async function buscarCep() {
    const cep = inputCep.value.trim();

    // Validação simples antes de chamar a API
    if (!/^\d{8}$/.test(cep)) {
        cepContainer.innerHTML = '<p class="erro">Digite um CEP válido com 8 números.</p>';
        return;
    }

    cepContainer.innerHTML = '<p class="loading">Consultando CEP...</p>';
    const url = `https://brasilapi.com.br/api/cep/v1/${cep}`;

    try {
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error('CEP não encontrado.');
        }

        const dados = await resposta.json();

        cepContainer.innerHTML = `
            <p><strong>Rua:</strong> ${dados.street || 'Não informada'}</p>
            <p><strong>Bairro:</strong> ${dados.neighborhood || 'Não informado'}</p>
            <p><strong>Cidade/UF:</strong> ${dados.city || 'Não informada'} - ${dados.state || ''}</p>
        `;
    } catch (erro) {
        cepContainer.innerHTML = `<p class="erro">${erro.message}</p>`;
    }
}

// ==========================================
// 4. CONSULTA DE FERIADOS NACIONAIS
// ==========================================
async function buscarFeriados() {
    const ano = inputAnoFeriados.value.trim();
    const anoAtual = new Date().getFullYear();

    if (!/^\d{4}$/.test(ano) || Number(ano) < 1900 || Number(ano) > anoAtual + 5) {
        feriadosContainer.innerHTML = '<p class="erro">Digite um ano válido.</p>';
        return;
    }

    feriadosContainer.innerHTML = '<p class="loading">Buscando feriados...</p>';
    const url = `https://nagerholidays.com/api/v4/Holidays/BR/${ano}`;

    try {
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error('Não foi possível consultar os feriados deste ano.');
        }

        const dados = await resposta.json();
        const feriadosNacionais = dados.filter(feriado => feriado.nationalHoliday === true);

        if (feriadosNacionais.length === 0) {
            feriadosContainer.innerHTML = '<p>Nenhum feriado nacional encontrado para este ano.</p>';
            return;
        }

        let lista = '<ul class="lista-resultados">';

        feriadosNacionais.forEach(feriado => {
            const data = new Date(`${feriado.date}T00:00:00`).toLocaleDateString('pt-BR');
            lista += `<li><strong>${data}</strong> — ${feriado.name}</li>`;
        });

        lista += '</ul>';
        feriadosContainer.innerHTML = lista;
    } catch (erro) {
        feriadosContainer.innerHTML = `<p class="erro">${erro.message}</p>`;
    }
}

// ==========================================
// 5. CONSULTA DE DDD
// ==========================================
async function buscarDdd() {
    const ddd = inputDdd.value.trim();

    if (!/^\d{2}$/.test(ddd)) {
        dddContainer.innerHTML = '<p class="erro">Digite um DDD válido com 2 números.</p>';
        return;
    }

    dddContainer.innerHTML = '<p class="loading">Consultando DDD...</p>';
    const url = `https://brasilapi.com.br/api/ddd/v1/${ddd}`;

    try {
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error('DDD não encontrado.');
        }

        const dados = await resposta.json();
        const cidades = dados.cities || [];

        let lista = '<ul class="lista-resultados">';
        cidades.forEach(cidade => {
            lista += `<li>${cidade}</li>`;
        });
        lista += '</ul>';

        dddContainer.innerHTML = `
            <p><strong>Estado:</strong> ${dados.state || 'Não informado'}</p>
            <p><strong>Cidades:</strong></p>
            ${cidades.length > 0 ? lista : '<p>Nenhuma cidade encontrada.</p>'}
        `;
    } catch (erro) {
        dddContainer.innerHTML = `<p class="erro">${erro.message}</p>`;
    }
}

// ==========================================
// 6. CONVERSOR DE MOEDAS
// ==========================================
function formatarMoeda(valor, moeda) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: moeda
    }).format(valor);
}

async function converterMoedas() {
    const valor = Number(inputValorMoeda.value);
    const origem = moedaOrigem.value;
    const destino = moedaDestino.value;

    if (inputValorMoeda.value.trim() === '' || !Number.isFinite(valor) || valor < 0) {
        conversorContainer.innerHTML = '<p class="erro">Digite um valor válido para converter.</p>';
        return;
    }

    // Se as moedas forem iguais, não precisamos consultar a API
    if (origem === destino) {
        conversorContainer.innerHTML = `
            <p><strong>Resultado:</strong> ${formatarMoeda(valor, destino)}</p>
            <p><small>As moedas selecionadas são iguais.</small></p>
        `;
        return;
    }

    conversorContainer.innerHTML = '<p class="loading">Convertendo...</p>';
    const url = `https://api.frankfurter.dev/v2/rate/${origem}/${destino}`;

    try {
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error('Não foi possível obter a cotação das moedas.');
        }

        const dados = await resposta.json();
        const resultado = valor * dados.rate;

        conversorContainer.innerHTML = `
            <p><strong>Resultado:</strong> ${formatarMoeda(resultado, destino)}</p>
            <p><small>Taxa utilizada: 1 ${origem} = ${dados.rate} ${destino}</small></p>
            <p><small>Data da cotação: ${new Date(`${dados.date}T00:00:00`).toLocaleDateString('pt-BR')}</small></p>
        `;
    } catch (erro) {
        conversorContainer.innerHTML = `<p class="erro">${erro.message}</p>`;
    }
}

// ==========================================
// 7. EVENTOS E INICIALIZAÇÃO
// ==========================================
btnTema.addEventListener('click', alternarTema);
btnAtualizar.addEventListener('click', carregarClima);
btnBuscarCep.addEventListener('click', buscarCep);
btnBuscarFeriados.addEventListener('click', buscarFeriados);
btnBuscarDdd.addEventListener('click', buscarDdd);
btnConverter.addEventListener('click', converterMoedas);

// Permite consultar usando a tecla Enter nos campos de busca
inputCep.addEventListener('keydown', evento => {
    if (evento.key === 'Enter') buscarCep();
});
inputAnoFeriados.addEventListener('keydown', evento => {
    if (evento.key === 'Enter') buscarFeriados();
});
inputDdd.addEventListener('keydown', evento => {
    if (evento.key === 'Enter') buscarDdd();
});

// Define o ano atual no campo de feriados
inputAnoFeriados.value = new Date().getFullYear();

// Executa ao carregar a página
carregarTemaSalvo();
carregarClima();
