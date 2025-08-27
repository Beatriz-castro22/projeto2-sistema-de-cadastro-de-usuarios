class Usuario {
    static totalUsuarios = 0
    #ativo
    constructor(nome, idade, email){
        this.nome = nome
        this.idade = idade
        this.email = email
        this.#ativo= false
        Usuario.totalUsuarios++
    }
    get boasVindas(){
        return`Bem-vindo, ${this.nome}!`
        
    }
    get ativo (){
        return this.#ativo
    }
    set ativo(value){
        if(typeof value === 'boolean'){
            this.#ativo = value
        }else{
            "usuario não ativo"
        }
    }
    static totalUsuarios(){
        return Usuario.totalUsuarios
    }
    mostrarDados(){
        console.log(`
            ${this.boasVindas}
            nome: ${this.nome}
            idade: ${this.idade}
            email: ${this.email}
            Ativo: ${this.ativo}
            total de usuarios criados: ${Usuario.totalUsuarios}`)
    
    }

}
module.exports = Usuario

