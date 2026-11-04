const validarNoBanco = (estoque, res, tipo) => {
    if(estoque.length === 0){
        res.status(404).json({
            sucesso: false,
            mensagem: `${tipo} não encontrado.`
        })
        return false
    }
    return true
}

const validarDadosProduto = ({nome, preco}) => {
    if(!nome || !preco){
        return "Ambos os dados (nome e preço) são necessários."
    }
    if(typeof preco !== "number" || preco <= 0){
        return "Preço inválido."
    }
    return null
}

app.put('/produtos/:id', async (req, res) => {
    try{
        const { id } = req.params
        const dados = req.body

        const produto = await queryAsync("SELECT * FROM produtos WHERE id = ?", [id])

        if(validarNoBanco(produto, res, "Produto")){
            return
        }
        if (Object.keys(dados).length === 0){
            return res.status(400).json({
                sucesso: false,
                mensagem: "Nenhum dado foi enviado."
            })
        }

        const erro = validarDadosProduto(dados)

        if(erro){
            return res.status(400).json({
                sucesso: false,
                mensagem: erro
            })
        }
        
        await queryAsync("UPDATE produto SET ? WHERE id = ?", [dados, id])
        res.status(200).json({
            sucesso: true,
            mensagem: "Produto atualizado com sucesso."
        })
    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: "Erro ao atualizar produto."
        })
    }
})

// TODO: Ver se precisa de log aqui depois