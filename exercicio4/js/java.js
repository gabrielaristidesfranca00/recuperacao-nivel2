
const produtos = [
    {
        nome: "Notebook Dell",
        categoria: "Eletrônicos",
        preco: 3500
    },
    {
        nome: "Smartphone Samsung",
        categoria: "Eletrônicos",
        preco: 1800
    },
    {
        nome: "Camiseta Básica",
        categoria: "Roupas",
        preco: 49.90
    },
    {
        nome: "Calça Jeans",
        categoria: "Roupas",
        preco: 129.90
    },
    {
        nome: "Relógio Digital",
        categoria: "Acessórios",
        preco: 199.90
    },
    {
        nome: "Mochila",
        categoria: "Acessórios",
        preco: 89.90
    }
];

const catalogo = document.getElementById("catalogo");
const selectCategoria = document.getElementById("categoria");
const campoBusca = document.getElementById("busca");

function mostrarProdutos(lista) {
    catalogo.innerHTML = "";

    lista.forEach(produto => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h2>${produto.nome}</h2>
            <p>Categoria: ${produto.categoria}</p>
            <p class="preco">
                ${produto.preco.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                })}
            </p>
        `;

        catalogo.appendChild(card);
    });

    if (lista.length === 0) {
        catalogo.innerHTML = "<p>Nenhum produto encontrado.</p>";
    }
}

function filtrarProdutos() {
    const categoriaSelecionada = selectCategoria.value;
    const textoBusca = campoBusca.value.toLowerCase();

    const produtosFiltrados = produtos.filter(produto => {
        const correspondeCategoria =
            categoriaSelecionada === "Todas" ||
            produto.categoria === categoriaSelecionada;

        const correspondeBusca =
            produto.nome.toLowerCase().includes(textoBusca);

        return correspondeCategoria && correspondeBusca;
    });

    mostrarProdutos(produtosFiltrados);
}

selectCategoria.addEventListener("change", filtrarProdutos);
campoBusca.addEventListener("input", filtrarProdutos);

// Exibe todos os produtos ao abrir a página
mostrarProdutos(produtos);
