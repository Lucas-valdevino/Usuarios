import express from "express"

const port = 3000
const host ='localhost'

const app = express()

app.use(express.json())

const users = [
    {   id:1,
        nome:'Lucas',
        email:'lucas@hotmail.com',
        sexo:'masculino',telefone:'19999999999'
    },

    {   id:2,
        nome:'Jaqueline',
        email:'jaq@hotmail.com',
        sexo:'feminino',
        telefone:'9777777777'
    }
]
//rota para recuperar os usuários
app.get('/users',(req,res) =>{
    res.status(200).json({resultado: users})
})
//Rota 2 para criar dados 
app.post('/users',(req,res) =>{
    const nome = req.body.nome
    const email = req.body.email
    const sexo = req.body.sexo
    const telefone = req.body.telefone

    // const {nome, email, sexo, telefone} = req.body   // isso é uma descronstrucao de objetos

    const newUser = {
        id:users.length + 1,
        nome:nome,
        email:email,
        sexo:sexo,
        telefone:telefone
    }

    users.push(newUser)
    res.status(201).json({resultado:"Certo!"})
})
app.delete('/users/:id',(req,res) => {
    const idUsuario = Number(req.params.id)
    const indice = users.findIndex(a => a.id === idUsuario)
    users.splice(indice,1)
    res.status(200).json({Resultado: "Usuarios removido"})

    if(indice === -1){
        res.status(400).json({Resultado: "Usuarios não encontrado!"})
    }
})


app.patch('/users/:id',(req,res) => {
    const id = Number(req.params.id)
    const {nome,telefone,email} = req.body
    const indice = users.findIndex(a => a.id === id)

    if(indice === -1){
        return res.status(400).json({Resultado: "Usuarios não encontrado!"})
    }    

    users[indice] = {
        id:id,
        nome: nome,
        telefone :telefone,
        email :email
    }

    return res.status(200).json({
        resultado:"Usuários atualizado com Sucesso!!!",
        usuario:users[indice]
    })
})
    
app.listen(port,host,()=>{
    console.log("Servidor na porta: " + port);
})

