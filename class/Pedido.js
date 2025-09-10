class Pedido {
    constructor(cliente, produtos) {
        this.cliente = cliente
        this.produtos = produtos
    }

    calcularTotal() {
        let resultado = 0
        for (let i = 0; i < this.produtos.length; i++) {
            resultado += this.produtos[i].preco
        }
        return resultado
    }
}

module.exports = Pedido