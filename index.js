const prompt = require("prompt-sync")()
const Usuario = require("./class/Usuario")

const usuario = []
let continuar = true
 
while(continuar){
    const nome = prompt("Digite o nome do usuário:")
    const idade = Number(prompt("Digite a idade do usuario:"))
    const email = prompt("Digite o email do usuário:")

    const user = new Usuario (nome, idade, email)

    const ativo = (prompt(`Usuário está ativo? [S/N]:`))
    if(ativo === 'S'|| ativo === 's'){
        user.ativo = true  
    }else if(ativo === 'N' || ativo ==='n'){
        user.ativo = false
    } else{
        console.log('Dados incorretos!')
        break
    }

    usuario.push(user)

    const adicionarUsuario = prompt(' Deseja adicionar outro usuário?:[S/N]')
    
    if(adicionarUsuario === 'S'|| adicionarUsuario === 's'){
        continuar = true
    } else if(adicionarUsuario === 'N'|| adicionarUsuario === 'n'){
        continuar = false
    }else{
        console.log('Dado incorreto!')
        break
    }
    for (let i = 0; i < usuario.length; i ++){
        usuario[i].mostrarDados()
    if(i < usuario.length -1){
        console.log(`
            ======================`)
    }

    }
}
if(usuario.legth > 0){
    usuario.totalUsuarios()
}



