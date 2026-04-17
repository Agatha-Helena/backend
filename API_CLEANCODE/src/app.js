//Exercício 1

app.get('/lista', async (req, res) => {
    try{
        const listagem = await queryAsync("SELECT * FROM lista")
        res.send(listagem)
    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: "Erro ao listar",
            erro: erro.message
        })
    }
})

app.get('/lista/:id', async (req, res) => {
    try{
        const { id } = req.params

        if(!id||isNaN(id)){
            return res.status(400).json({
                sucesso: false,
                mensagem: "ID inválido"
            })
        }

        const listagem = await queryAsync("SELECT * FROM lista WHERE id = ?", [id])

        if (listagem.length === 0) {
            res.send("Não encontrado")
        } else {
            res.send(listagem[0])
        }
    } catch (erro) {
        res.send("Erro ao buscar")
    }
})

//Exercício 2

app.post('/pedidos', async (req, res) => {
    try{
        const { cliente, valor } = req.body

        if (!cliente) {
            res.send("Informação obrigatória")
        }

        if (!valor) {
            res.send("Informação obrigatória")
        }

        if (typeof valor != "number") {
            res.send("Insira um número positivo")
        }

        const pedidoNovo = {
            cliente: cliente.trim(),
            valor: valor
        }

        const registrado = await queryAsync("INSERT INTO pedido SET ?", [pedidoNovo])

        res.send("ok")
    } catch (erro) {
        res.send("Erro ao registrar")
    }
})

//Exercício 3

app.put('/salas/:id', async (req, res) => {
    try {
        const { id } = req.params
        const { cor, numeroextenso } = req.body

        if (!id||isNaN(id)){
            res.send("ID inválido")
        }
        const sala = await queryAsync("SELECT * FROM sala WHERE id = ?", [id])

        if (sala.length === 0) {
            res.send("Não encontrado")
        }

        const atualizado = {}

        if (cor !== undefined)atualizado.cor = cor.trim()
        if (numeroextenso !== undefined) atualizado.numeroextenso = numeroextenso.trim()

        if (Object.keys(atualizado).length === 0){
            res.send("Nenhum dado enviado")
        }

        await queryAsync("UPDATE sala SET ? WHERE id = ?", [atualizado, id])

        res.send("Atualizado")
    } catch (erro) {
        res.send("Não atualizado")
    }
})

app.delete('/salas/:id', async (req, res) => {
    try{
        const { id } = req.params

        const sala = await queryAsync("SELECT * FROM sala WHERE id = ?", [id])

        if (sala.length === 0) {
            return res.send("Não encontrado")
        }

        await queryAsync("DELETE FROM sala WHERE id = ?", [id])

        res.send("Deletado")
    } catch (erro) {
        res.send("Erro ao deletar")
    }
})

module.exports = app

/*Não compreendido, mas encurtei o código e creio que completei ele ???????????????????????????????????? */