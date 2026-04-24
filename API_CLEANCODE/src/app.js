/* //Exercício 1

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

module.exports = app */

/*Não compreendido, mas encurtei o código e creio que completei ele ???????????????????????????????????? */
/* ------------------------------------------------------------------------------------------------------------ */
/* Corrigido: */

/* EXERCÍCIO 1 */

const validarExistencia = (resultado, res, tipo) =>{
    if (resultado.length === 0){
        res.status(404).json({
            sucesso: false,
            mensagem: `${tipo} não encontrado(a).`
        })
        return false
    }
    return true
}

app.get('/usuarios', async (req, res) =>{
    try{
        const listaUsuarios = await queryAsync("SELECT * FROM usuarios")
        res.status(200).json({
            sucesso: true,
            dados: listaUsuarios,
            total: listaUsuarios.length
        })
    } catch (erro){
        res.status(500).json({
            sucesso: false,
            mensagem: "Erro ao listar usuários"
        })
    }
})

app.get("/usuarios/:id", async (req, res) => {
    try {
        const {id} = req.params
        const usuario = await queryAsync ("SELECT * FROM usuariso WHERE id = ?", [id])

        if(!validarExistencia(usuario,res,"Usuario")){
            return
        }

        res.status(200).json({
            sucesso: true,
            dados: usuario[0]
        })

    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: "Erro ao listar usuários"
        })
    }
})

/* EXERCÍCIO 2 */

const validarDados = ({cliente, valor}) => {
    if(!cliente || !valor){
        return "Cliente e valor são obrigatórios."
    }
    if(typeof valor !== "number" || valor <= 0){
        return "Valor inválido."
    }
    return null
}

app.post('/pedidos', async (req,res) => {
    try{
        const erro = validarDados(req.body)

        if(erro){
            return res.status(400).json({
                sucesso: false,
                mensagem: erro
            })
        }

        await queryAsync("INSERT INTO pedido SET ?", [req.body])

        res.status(201).json({
            sucesso: true,
            mensagem: "Pedido cadastrado."
        })
    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: "Erro ao cadastrar pedido."
        })
    }
})

/* EXERCÍCIO 3 */

app.put("/salas/:id", async (req, res) => {
    try {
        const { id } = req.params
        const dados = req.body

        const sala = await queryAsync("SELECT * FROM salas WHERE id = ?", [id])

        if(validarExistencia(sala, res, "Sala")){
            return 
        }
        if (Object.keys(dados).length === 0){
            return res.status(400).json({
                sucesso: false,
                mensagem: "Nenhum dado enviado."
            })
        }

        await queryAsync("UPDATE sala SET ? WHERE id = ?", [dados, id])

        res.json({
            sucesso: true,
            mensagem: "Sala atualizada"
        })
    } catch (erro){
        res.status(500).json({
            sucesso: false,
            mensagem: "Erro ao atualizar sala."
        })
    }
})

app.delete('/salas/:id', async (req, res) => {
    try{
        const {id} = req.params

        const sala = await queryAsync("SELECT * FROM salas WHERE id = ?", [id])

        if(!validarExistencia(sala, res, "Sala")){
            return
        }

        await queryAsync("DELETE FROM salas WHERE id = ?", [id])

        res.json({
            sucesso: true,
            mensagem: "Sala deletada."
        })
    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: "Erro ao deletar sala."
        })
    }
})