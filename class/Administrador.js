const Usuario = require("./Usuario")

class Administrador extends Usuario {
    constructor(nome, idade) {
        super(nome, idade)
        this.produtos = []
    }
    acessoPainel() {
        return "Acesso ao painel administrativo."
    }

    adicionarProduto(produto) {
        this.produtos.push(produto)
    }

    removerProduto(produto) {
        let index = this.produtos.indexOf(produto)
        this.produtos.splice(index, 1)
    }
}

module.exports = Administrador