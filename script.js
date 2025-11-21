let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector(".search-container input");
let dados = [];

async function iniciarBusca() {
    // 1. Carga de datos: Carrega os dados apenas uma vez para otimizar
    if (dados.length === 0) {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    }

    let termoBusca = campoBusca.value.toLowerCase();

    // 2. Búsqueda simple (Filtro por substring en campos clave)
    let dadosFiltrados = dados.filter(dado => {
        // Busca se o termo existe no nome comercial OU no princípio ativo
        return dado.nome_comercial.toLowerCase().includes(termoBusca) || 
               dado.principio_ativo.toLowerCase().includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    // Limpa os cards antigos antes de renderizar os novos
    cardContainer.innerHTML = "";

    if (dados.length === 0) {
         cardContainer.innerHTML = "<p class='not-found'>Nenhum medicamento encontrado. Tente buscar por Nome Comercial ou Princípio Ativo.</p>";
         return;
    }

    for ( let dado of dados) {
        let article = document.createElement("article");
        // Adicionamos um listener para o evento de click no artigo
        article.addEventListener('click', function() {
            // Quando se faz clique, 'toggle' a classe 'expanded'
            article.classList.toggle('expanded');
        });
        
        // El contenido inicial del card (vista resumida)
        let resumo = `
            <h2>${dado.nome_comercial} <span class="classe-badge">${dado.classe_terapeutica}</span></h2>
            <p><strong>Princípio Ativo:</strong> ${dado.principio_ativo}</p>
            <p><strong>Apresentação:</strong> ${dado.apresentacao}</p>
            <p class='snippet'>${dado.indicacoes.substring(0, 100)}...</p>
            <span class='ver-mais'>Clique para ver detalhes completos...</span>
        `;
        
        // El contenido completo (oculto por defecto)
        let detalhes = `
            <div class="detalhes-completos">
                <h3>Indicações:</h3>
                <p>${dado.indicacoes}</p>
                <h3>Posologia (Dosagem):</h3>
                <p>${dado.dosagem}</p>
                <h3>Contraindicações:</h3>
                <p>${dado.contraindicacoes}</p>
                <p class="anvisa-link"><a href="${dado.bula_url}" target="_blank">Bula Completa Oficial (ANVISA)</a></p>
            </div>
        `;

        // Insertamos ambos, y luego usaremos CSS para ocultar 'detalhes-completos'
        article.innerHTML = resumo + detalhes;
        cardContainer.appendChild(article);
    }
}

// =========================================================


// 1. Carga inicial de todos os cards assim que a página é carregada.
document.addEventListener('DOMContentLoaded', iniciarBusca);

// 2. Listener para a busca em tempo real (filtra enquanto o usuário digita).
if (campoBusca) {
    campoBusca.addEventListener('input', iniciarBusca);
}

// 3. Listener para o botão de busca (se o usuário clicar, embora o 'input' já faça o trabalho)
let botaoBusca = document.getElementById('botao-busca');
if (botaoBusca) {
    botaoBusca.addEventListener('click', iniciarBusca);
}