class Usuario {
    #nome
    #idade
    constructor(nome, idade) {
        this.#nome = nome
        this.#idade = idade
    }

    acessoPainel() {
        return "Acesso genérico ao sistema"
    }

    get nome() {
        return this.#nome
    }

    set nome(valor){
        this.#nome = valor
    }

    get idade() {
        return this.#idade
    }

    set nome(valor){
        this.#nome = valor
    }
}

module.exports = Usuario