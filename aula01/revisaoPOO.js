/*Exercício 1 - Classe Simples (pessoa)

Crie uma classe chamada Pessoa que possua:
- nome
- idade

Crie um método apresentar() que exiba no console o nome e a idade da pessoa.*/

class Pessoa {
    constructor(nome, idade){
        this.nome = nome
        this.idade = idade
    }

    apresentar() {
        console.log(`Eu sou o ${this.nome} e tenho ${this.idade} anos.`)
    }
}

let pessoa = new Pessoa ('Fulano', 21)
pessoa.apresentar()

/*Exercício 2 - Classe simples (produto)

Crie uma classe Produto com:

- nome
- preco

Crie um método mostrarPreco() que exia o nome do produto e seu preço.*/

class Produto {
    constructor(nome, preco){
        this.nome = nome
        this.preco = preco
    }

    mostrarPreco(){
        console.log(`Produto: ${this.nome} | Preço: R$${this.preco.toFixed(2)}`)
    }
}

let produto = new Produto ('Pizza de Cachorro-quente', 23.00)
produto.mostrarPreco()

/*Exercício 3 - Herança  
Crie uma classe Funcionario com:
- nome

crie uma classe Gerente que herda de Funcionario e possui:
- setor

Crie um método que exiba o nome e o setor do gerente.*/

class Funcionario {
    constructor (nome){
        this.nome = nome
    }
}

class Gerente extends Funcionario{
    constructor(nome, setor){
        super(nome)
        this.setor = setor
    }

    informacao(){
        console.log(`Nome: ${this.nome} | Setor: ${this.setor}`)
    }
}

let funcionario2 = new Gerente ("Seila", 2)
funcionario2.informacao()

/* Exercício 4 - Herança (Veículo)

Crie uma classe veículo com:
- marca

Crie uma classe Carro que herda de Veiculo e possui:
- modelo

Crie um método que exiba a marca e o modelo do carro.*/

class Veiculo{
    constructor(marca){
        this.marca = marca
    }
}

class Carro extends Veiculo{
    constructor(marca, modelo){
        super(marca)
        this.modelo = modelo
    }

    infocarro(){
        console.log(`Marca: ${this.marca} | Modelo: ${this.modelo}`)
    }
}

let carro1 = new Carro ("Seila", "Seila2")
carro1.infocarro()

/*Exercício 5 -  Encapsulamento (Conta)

Crie uma classe Conta onde:

- o saldo seja um atributo privado
- exista um método depositar(valor)
- exista um método mostrarSaldo()*/

class Conta{
    #saldo
    constructor(){
        this.#saldo = 0
    }

    depositar(valor){
        if (valor > 0){
            this.#saldo += valor,
            console.log("Saldo definido")
        }else {
            console.log("Valor inválido.")
        }
    }
    mostrarSaldo(){
        console.log(`Você tem R$${this.#saldo.toFixed(2)} de saldo.`)
    }     
    
}

let conta1 = new Conta ()
conta1.mostrarSaldo()
conta1.depositar(200)
conta1.mostrarSaldo()

/*Exercício 6 - Encapsulamento (Aluno)

Crie uma classe Aluno onde:
- a nota seja um atributo privado
- exista um método definirNota(nota)
- exista um método mostrarNota()*/

class Aluno{
    #nota

    definirNota(nota){
        if (nota >= 0 && nota <= 10){
            this.#nota = nota
        } else {
            console.log("Nota inválida, digite um número de 1 a 10.")
        }
    }

    mostrarNota(){
        console.log(`Sua nota é ${this.#nota.toFixed(1)}`)
    }
}

let aluno1 = new Aluno()

aluno1.definirNota(11)
aluno1.definirNota(9.5)
aluno1.mostrarNota()
