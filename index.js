const Administrador = require("./class/Administrador")
const Cliente = require("./class/Cliente")
const Pedido = require("./class/Pedido")
const Produto = require("./class/Produto")
const Usuario = require("./class/Usuario")

const cliente1 = new Cliente("Maria", 20)
const produto1 = new Produto("Camisa", 50, 10)

cliente1.adicionarProduto(produto1)

console.log(cliente1.carrinho)

const pedido = new Pedido(cliente1, cliente1.carrinho);
console.log(pedido.calcularTotal());

const admin = new Administrador("João", 30);
const produto2 = new Produto("Tênis", 200, 5);

admin.adicionarProduto(produto2);
console.log(admin.produtos);

console.log("")
console.log("")
const rosiele = new Usuario("Rosiele", 16)
console.log(rosiele.acessoPainel())

const sabonete = new Produto("Sabonete", 6, 30)
const chocolate = new Produto("Chocolate", 25, 40)


console.log("=================================")

const dante = new Administrador("Rodolfo", 18)
console.log(dante.acessoPainel())

dante.adicionarProduto(sabonete)
dante.adicionarProduto(chocolate)

console.log("Produtos cadastrados pelo admin: ")
console.log(dante.produtos)

console.log("=================================")

const beatriz = new Cliente("Ren", 16)
beatriz.acessoPainel()

beatriz.adicionarProduto(sabonete)
beatriz.adicionarProduto(chocolate)

console.log("Carrinho da cliente: ")
console.log(beatriz.carrinho)