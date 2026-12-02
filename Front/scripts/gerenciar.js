
async function buscartodos() {

    const response = await fetch('http://localhost:3000/api/v1/Produtos')
    const data = await response.json()

    console.log(data)

    const produtos = document.getElementById("listaProdutos")

    produtos.innerHTML = ""

    data.db.forEach(produto => {

        const pd = document.createElement("pd")

        pd.innerHTML = `
        <strong>${ produto.produto}</strong>
        | ${produto.quantidade}
        | ${produto.movimentacao}
        | ${produto.responsavel}
        | Estoque: ${produto.estoque ? "Sim" : "Não"}

        <button class="edit-button" onclick="editar(${produto.id})">
            Editar
        </button>

        <button class="delete-button" onclick="deletar(${produto.id})">
            Excluir
        </button>
    `

        produtos.appendChild(pd)

    })
}
// Executa automaticamente ao abrir a página
document.addEventListener("DOMContentLoaded", () => {
    buscartodos()
})

async function editar(id) {
    const busca = await fetch(`http://localhost:3000/api/buscarProduto/${id}`)
    const dataProduto = await busca.json()

    if (!busca.ok) {
        alert(dataProduto.message)
        return
    }

    const produto = prompt("Nome do produto:", dataProduto.produto.produto)
    if (produto === null) return

    const quantidade = prompt("Quantidade movimentada:", dataProduto.produto.quantidade)
    if (quantidade === null) return

    const movimentacao = prompt("Movimentação (Entrada ou Saída):")
    if (movimentacao === null) return

    const response = await fetch(`http://localhost:3000/api/Quantidade/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ produto, quantidade, movimentacao })
    })

    const data = await response.json()
    alert(data.message)

    if (response.ok) {
        buscartodos()
    }
}


async function deletar(id) {

    const confirmar = confirm(
        `Deseja realmente excluir a tarefa ${id}?`
    )

    if (!confirmar) {
        return
    }

    const response = await fetch(
        `http://localhost:3000/api/deletarProduto/${id}`,
        {
            method: "DELETE"
        }
    )

    const data = await response.json()

    alert(data.message)

    buscartodos()
}