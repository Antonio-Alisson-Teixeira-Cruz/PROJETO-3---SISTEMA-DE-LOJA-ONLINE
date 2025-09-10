const Usuario = require("./Usuario")

class Cliente extends Usuario {
    constructor(nome, idade) {
        super(nome, idade)
        this.carrinho = []
    }
    acessoPainel() {
        return "Acesso ao painel de compras."
    }

    adicionarProduto(produto) {
        this.carrinho.push(produto)
    }

    visualizarProdutos() {
        if (this.carrinho, length == 0) {
            return "Não há nenhum produto no carrinho."
        } else {
            return `Carrinho da cliente: ${this.carrinho}`
        }
    }
}

module.exports = Cliente