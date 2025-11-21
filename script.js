const cardContainer = document.querySelector(".card-container");
const inputBusca = document.querySelector("input");

let dados = [];

async function carregarDados() {
    if (dados.length === 0) {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
    }
}

async function iniciarBusca() {
    await carregarDados();
    const termoBusca = inputBusca.value.toLowerCase();

    const resultados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descrição.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(items) {
    cardContainer.innerHTML = ""; // Limpa os resultados anteriores
    for (const dado of items) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p><strong>Ano de criação:</strong> ${dado.data_criacao}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}


    