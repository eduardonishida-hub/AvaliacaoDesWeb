async function criar() {

    const id = Number(document.getElementById('id').value)
    const produto = document.getElementById('produto').value
    const quantidade = document.getElementById('quantidade').value
    const movimentacao = document.getElementById('movimentacao').value
    const responsavel = document.getElementById('responsavel').value
    const estoque = document.getElementById('estoque').checked

    const response = await fetch(
        'http://localhost:3000/api/cadastro',
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id,
                produto,
                quantidade,
                movimentacao,
                responsavel,
                estoque
            })
        }
    )

    const resultadoApi = await response.json()

    console.log(resultadoApi)

    document.getElementById('resultado').innerText =
        resultadoApi.message
}