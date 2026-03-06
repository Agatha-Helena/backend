import express from 'express'

const app = express()

app.use(express.json())

const musicas = [
    {
        id:233,
        titulo: "Construção",
        artista: "Chico Buarque",
        genero: "MPB",
        ano_publicacao: 1998
    }
]

function buscarMusica(id){
    return musicas.findIndex(m => {
        return m.id === Number(id)
    })
}

app.get("/musicas", (req, res) => {
    res.status(200).json(musicas)
})


export default app