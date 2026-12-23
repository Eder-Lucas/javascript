const retorno = document.querySelector("p#retornoServidor")
const btnAdicionar = document.querySelector("button#btnAdicionar")
const campoNome = document.querySelector("input#nome")
const listaUsuarios = document.querySelector("p#listaUsuarios")

btnAdicionar.addEventListener('click', lista)

async function lista() {
    // Recebe a resposta em HTTP
    const resposta = await fetch("http://192.168.1.19:5000/user")

    // Converte para json, pegando apenas o corpo da resposta
    const itens = await resposta.json()

    // Requisição POST
    const salvaNome = await fetch("http://192.168.1.19:5000/salvar", {
        method: "POST",
        headers: {
            "content-Type": "application/json"
        },
        body: JSON.stringify({
            nome: campoNome.value
        })
    })
    const usuarios = await salvaNome.json()   

    const ultimoUsuario = usuarios[usuarios.length - 1]

    // Mostra os dados na tela
    retorno.innerHTML = "A API retornou: " + itens.mensagem + "<br>"
    retorno.innerHTML += "Novo usuário: " + JSON.stringify(ultimoUsuario)
    listaUsuarios.innerText = JSON.stringify(usuarios)  
}

async function mostra() {
     // Recebe a resposta em HTTP
    const resposta = await fetch("http://192.168.1.19:5000/dados")

    // Converte para json, pegando apenas o corpo da resposta
    const itens = await resposta.json()

    retorno.innerHTML = JSON.stringify(itens) + "<br>"
}

setInterval(mostra, 1000)