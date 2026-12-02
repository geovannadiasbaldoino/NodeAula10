import express from 'express'
import conexao from './db.js'

const app = express()
const PORTA = 3000

//permite ler JSON enviado pelo front end
app.use(express.json())

//serve os arquivos html
app.use(express.static("public"))

app.listen(PORTA, () => {
    console.log(`Servidor rodando em http:localhost:${PORTA}`)
})

//rota de cadastro(post)
app.post("/api/cadastrar", async (req, res) => {
    const nome = req.body.nome
    const email = req.body.email
    const senha = req.body.senha

    //verificar se algum dado está vazio
    if(!nome || !email || !senha){
        return res.status(400).json({
            mensagem: "Preencha todos os campos!"
        })
    }

    try {
        const sql = "insert into tb_usuarios (nome, email, senha) values (?,?,?)"
        await conexao.query(sql, [nome, email, senha])
        return res.status(201).json({
            mensagem: "Usuário cadastrado com sucesso!"
        })
    } catch (error) {
        //verifica se o erro ocorreu porque já existe um registro com o mesmo valor em um campo único (por exemplo, email)
        if(error.code === "ER_DUP_ENTRY"){
            return res.status(400).json({
                mensagem: "Este email já está cadastrado"
            })
        }
        //mostra o erro completo no terminal do servidor
        console.log(error)
        return res.status(500).json({
            mensagem: "Erro ao cadastrar no banco de dados"
        })
    }

    
})

//Rota de login(post)
app.post("/api/login", async (req, res) => {
    const email = req.body.email
    const senha = req.body.senha

    //verificar se algum dado está vazio
    if(!email || !senha){
        return res.status(400).json({
            mensagem: "Informe e-mail e senha!"
        })
    }

    try {
        const sql = "select * from tb_usuarios where email = ? and senha = ?"
        const [linhas] = await conexao.query(sql, [email, senha])

        if(linhas.length > 0 ){
            const tb_usuario = linhas[0]
            return res.status(200).json({
                mensagem: "Bem vindo, " + tb_usuario.nome + "!",
                tb_usuario: {id:tb_usuario.id, nome:tb_usuario.nome, email:tb_usuario.email}
            })
        }else{
            return res.status(401).json({mensagem: "E-mail ou senha incorretos"})
        }
    } catch (error) {
        return res.status(500).json({mensagem:"Erro no servidor ao tentar logar"})
    }
})

app.put("/api/redefinir", async (req,res) => {
    
})