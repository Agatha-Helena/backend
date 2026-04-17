const express = require('express')
const pool = require('./config/database')

const app = express()
app.use(express.json())

const queryAsync = (sql, values = []) => {
    return new Promise((resolve, reject) => {
        pool.query(sql, values, (err, results) => {
            if(err) reject(err)
            else resolve (results)
        })
    })
}

app.get('/', (req,res) => {
    res.send("API CINEMA")
})

//--------------------------------------------------------------

app.get('/filmes/:id', async (req,res) => {
    try{
        const {id} = req.params

        if(!id || isNaN(id)){
            return res.status(400).json({
                sucesso: false,
                mensagem: 'ID de filme inválido'
            })
        }
        const filme = await queryAsync('SELECT * FROM filme WHERE id = ?', [id])

        if(filme.length === 0){
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Filme não encontrado'
            })
        }

        res.json({
            sucesso: true,
            dados: filme[0]
        })
    } catch (erro) {
        console.error('Erro ao listar filmes:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao listar filmes',
            erro: erro.message
        })
    }
})

app.get('/filmes', async (req,res) => {
    try{
        const filmes = await queryAsync('SELECT * FROM filme')
        res.json({
            sucesso: true,
            dados: filmes,
            total: filmes.length
    })
    } catch (erro) {
        console.error('Erro ao listar filmes:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao listar filmes',
            erro: erro.message
        })
    }
})

//--------------------------------------------------------------

app.post('/filmes', async (req,res) => {
    try {
        const{titulo, genero, duracao, classificacao, data_lancamento} = req.body
        if (!titulo || !genero || !duracao){
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Título, gênero e duração são obrigatórios'
            })
        }

        if(typeof duracao !== 'number' || duracao <= 0){
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Duração deve ser um número positivo'
            })
        }

        const novoFilme = {
            titulo: titulo.trim(),
            genero: genero.trim(),
            duracao: duracao,
            classificacao: classificacao || null,
            data_lancamento: data_lancamento || null
        }

        const resultado = await queryAsync('INSERT INTO filme SET ?', [novoFilme])
        res.status(201).json({
            sucesso: true,
            mensagem: 'Filme criado com sucesso',
            id: resultado.insertId
        })
    } catch (erro){
        console.error('Erro ao cadastrar filme:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao cadastrar filme',
            erro: erro.message
        })
    }
})

//--------------------------------------------------------------

app.put('/filmes/:id', async (req,res) =>{
    try {
        const {id} = req.params
        const {titulo, genero, duracao, classificacao, data_lancamento} = req.body

        if (!id || isNaN(id)) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'ID de filme inválido.'
            })
        }

        const filmeExiste = await queryAsync('SELECT * FROM filme WHERE id = ?', [id])
       
        if (filmeExiste.length === 0) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Filme não encontrado'
            })
        }

        const filmeAtualizado = {}

        if(titulo !== undefined) filmeAtualizado.titulo = titulo.trim()
        if(genero !== undefined) filmeAtualizado.genero = genero.trim()
        if(duracao !== undefined) {
            if(typeof duracao !== 'number' || duracao <= 0)
                return res.status(400).json({
                    sucesso: false,
                    mensagem: 'Duração deve ser um número positivo.'
            })
            filmeAtualizado.duracao = duracao
        }
        if(classificacao !== undefined) filmeAtualizado.classificacao = classificacao.trim()
        if(data_lancamento !== undefined) filmeAtualizado.data_lancamento = data_lancamento
       
        if(Object.keys(filmeAtualizado).length === 0){
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Nenhum campo para atualizar'
            })
        }

        await queryAsync('UPDATE filme SET ? WHERE id = ?', [filmeAtualizado, id])
        res.json({
            sucesso: true,
            mensagem:'Filme atualizado!'
        })

    } catch (erro) {
        console.error('Erro ao atualizar filme', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao atualizar filme',
            erro: erro.message
        })
    }
})

//--------------------------------------------------------------

app.delete('/filmes/:id', async (req,res) => {
    try{
        const {id} = req.params

        if(!id || isNaN(id)){
            return res.status(400).json({
                sucesso: false,
                mensagem: 'ID de filme inválido'
            })
        }
        const filme = await queryAsync('SELECT * FROM filme WHERE id = ?', [id])

        if(filme.length === 0){
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Filme não encontrado'
            })
        }

        await queryAsync('DELETE FROM filme WHERE id = ?', [id])
        res.json({
            sucesso: true,
            mensagem: 'Filme apagado com sucesso'
        })
    } catch (erro){
        console.error('Erro ao apagar o filme', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao apagar o filme',
            erro: erro.message
        })
    }
})

//--------------------------------------------------------------

app.get('/salas/:id', async(req,res) =>{
    try{
        const {id} = req.params

        if(!id || isNaN(id)){
            return res.status(400).json({
                sucesso: false,
                mensagem: 'ID de sala inválido'
            })
        }

        const salas = await queryAsync('SELECT * FROM sala WHERE id = ?', [id])

        if(salas.length === 0){
            return res.status(404).json({
                sucesso: false,
                mensagem: 'ID de sala não encontrada'
            })
        }

        res.json({
            sucesso: true,
            dados: salas[0]
        })
    } catch (erro){
        console.error('Erro ao listar as salas: ', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao listar as salas.',
            erro: erro.message
        })
    }
})

app.get('/salas', async(req,res) =>{
    try{
        const salas = await queryAsync('SELECT * FROM sala')
        res.json({
            sucesso: true,
            dados: salas,
            total: salas.length
        })
    } catch (erro){
        console.error('Erro ao listar salas: ', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao listar salas',
            erro: erro.message
        })
    }
})
//--------------------------------------------------------------

app.post('/salas', async (req,res) =>{
    
})

//--------------------------------------------------------------

app.get('/sessoes/:id', async (req,res) =>{
    try {
        const {id} = req.params

        if (! id || isNaN (id)){
            return res.status(400).json({
                sucesso: false,
                mensagem: 'ID de sessão inválido'
            })
        }

        const sessoes = await queryAsync('SELECT * FROM sessao WHERE id = ?', [id])

        if(sessoes.length === 0){
            return res.status(404).json({
                sucesso: false,
                mensagem: 'ID de sessão não encontrado'
            })
        }

        res.json({
            sucesso: true,
            dados: sessoes[0]
        })
    }
    catch (erro){
        console.error('Erro ao listar as sessões:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao listar sessões',
            erro: erro.message
        })
    }
})

app.get('/sessoes', async(req,res) =>{
    try{
        const sessoes = await queryAsync('SELECT * FROM sessao')
        res.json({
            sucesso: true,
            dados: sessoes,
            total: sessoes.length
        })
    } catch (erro){
        console.error('Erro ao listar sessões:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao listar sessões',
            erro: erro.message
        })
    }
})

//--------------------------------------------------------------

app.post('/sessoes/:id', async(req,res) => {})

//--------------------------------------------------------------

app.get('/ingressos/:id', async(req,res) => {
    try{
        const {id} = req.params

        if(!id || isNaN(id)){
            return res.status(400).json({
                sucesso: false,
                mensagem: 'ID de ingresso inválido'
            })
        }

        const ingressos = await queryAsync('SELECT * FROM ingresso WHERE id = ?', [id])

        if(ingressos.length === 0){
            return res.status(404).json({
                sucesso: false,
                mensagem: 'ID de ingresso não encontrado'
            })
        }

        res.json({
            sucesso: true,
            dados: ingressos[0]
        })
    } catch (erro){
        console.error('Erro ao listar ingressos:', erro),
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao listar ingressos',
            erro: erro.message
        })
    }
})

app.get('/ingressos', async(req, res) =>{
    try{
        const ingressos = await queryAsync('SELECT * FROM ingresso')
        res.json({
            sucesso: true,
            dados: ingressos,
            total: ingressos.length
        })
    } catch(erro){
        console.error('Erro ao listar ingressos:', erro)
        res.status(500).json({
            sucesso: false,
            mensagem: 'Erro ao listar ingressos',
            erro: erro.message
        })
    }
})

//--------------------------------------------------------------

module.exports = app