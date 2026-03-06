class Sistema {
    constructor (idcadastro){
        this.idcadastro = idcadastro
    }
}

class Filmes {
    constructor(titulo, duracao){
        this.nome = titulo,
        this.duracao = duracao,
    }

    mostrarFilme(titulo){
        this.titulo = titulo,
        console.log(`Nome do filme: ${this.titulo} | Duração: ${this.duracao}`)
    }
}

class Salas {
    constructor(localizacao, status){
        this.localizacao = localizacao,
        this.status = status
    }
}

class Sessões {
    constructor(nomefilme, horario){
        this.nomefilme = nomefilme,
        this.horario = horario
    }
}

class Ingressos {
    constructor (valor, sessao){
        this.valor = valor,
        this.sessao = sessao
    }
}