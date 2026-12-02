import express from 'express';
import db from './repository/index.js';
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors())

//C

app.post("/api/cadastro", (req, res) => {
    const { id, produto, quantidade, movimentacao, responsavel } = req.body
    
    if (!id || !produto || !quantidade || !movimentacao || !responsavel) {
        res.send({ message: "Falta de informação" })
        return
    }
    //cadastrar
    db.push({ id, produto, quantidade, movimentacao, responsavel, estoque: true})
    res.send({ message: "Produto Cadastrado!" })
})


//R

app.get("/api/buscarProduto/:id", (req, res) => {
    const id = Number(req.params.id)
    
    const produto = db.find(p => p.id === id)
    
    if (!produto) {
        res.status(404).send({ message: "Produto não encontrado!" })
        return
    }
    res.send({ message: "Produto encontrado", produto })
})

app.get("/api/produtosEstocados", (req, res) => {
    const estocados = db.filter(t => t.estoque === true)
    
    if (estocados.length === 0) {
        return res.status(404).send({
            message: "Nenhum produto em estoque!"
        })
    }
    
    res.send({
        message: "Produto em estoque encontrado",
        produtos: estocados
    })
})

app.get("/api/v1/Produtos", (req, res) => {
    res.send({ message: "Produtos encontrados", db })
})


//U
app.put("/api/Quantidade/:id", (req, res) => {
    const id = Number(req.params.id)
    const { produto, quantidade, movimentacao } = req.body
    const produtos = db.find(it => it.id === id)
    
    if (!produtos) {
        res.status(404).send({ message: "Produto não encontrado!" })
        return
    }

    const quantidadeMovimentada = Number(quantidade)

    if (isNaN(quantidadeMovimentada) || quantidadeMovimentada <= 0) {
        res.status(400).send({ message: "Informe uma quantidade válida!" })
        return
    }

    if (movimentacao === "Entrada") {
        produtos.quantidade += quantidadeMovimentada
        produtos.estoque = true
    } else if (movimentacao === "Saída" || movimentacao === "Saida") {
        if (!produtos.estoque || quantidadeMovimentada > produtos.quantidade) {
            res.status(400).send({ message: "Estoque insuficiente para realizar a saída!" })
            return
        }

        produtos.quantidade -= quantidadeMovimentada
        produtos.estoque = produtos.quantidade > 0
    } else {
        res.status(400).send({ message: "Movimentação inválida!" })
        return
    }

    produtos.produto = produto
    produtos.movimentacao = movimentacao
    res.send({ message: "Produto alterado com sucesso" })
})

app.put("/api/estoque/:id", (req, res) => {
    const id = Number(req.params.id)
    const produtos = db.find(it => it.id === id)

    if (!produtos) {
        return res.status(404).send({
            message: "Produto não encontrado!"
        })
    }

    produtos.estoque = !produtos.estoque

    res.send(produtos)
})

//D

app.delete("/api/deletarProduto/:id", (req, res) => {
    const id = Number(req.params.id)
    
    const index = db.findIndex(it => it.id === id)
    
    if (index === -1) {
        res.status(404).send({ message: "Produto não encontrado" })
        return
    }

    db.splice(index, 1)

    res.send({ message: "Produto deletado com sucesso!" })

})

app.listen(3000, () => {
    console.log(`Servidor rodando em http://localhost:${3000}`);
});