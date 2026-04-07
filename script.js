let botao = document.querySelector("#cadastrar");

let nome = document.querySelector("#nome");
let email = document.querySelector("#email");
let senha = document.querySelector("#senha");
let telefone = document.querySelector("#telefone");
let endereco = document.querySelector("#endereco");

let mensagem = document.querySelector("#mensagem");

let msgNome = document.querySelector("#msgNome");
let msgEmail = document.querySelector("#msgEmail");
let msgSenha = document.querySelector("#msgSenha");
let msgTelefone = document.querySelector("#msgTelefone");
let msgEndereco = document.querySelector("#msgEndereco");

let adicionar_telefone = document.querySelector("#adicionar_telefone");

//  Adicionar novo telefone
adicionar_telefone.addEventListener("click", function () {

    let novo_label = document.createElement("p");
    novo_label.textContent = "Telefone:";

    let novo_telefone = document.createElement("input");
    novo_telefone.placeholder = "(19) 99999-9999";

    let excluir = document.createElement("button");
    excluir.textContent = "Excluir";
    excluir.type = "button";

    document.querySelector("form").appendChild(novo_label);
    document.querySelector("form").appendChild(novo_telefone);
    document.querySelector("form").appendChild(excluir);

    excluir.addEventListener("click", function () {
        novo_label.remove();
        novo_telefone.remove();
        excluir.remove();
    });
});

//  Validação de email
email.addEventListener("keyup", function () {
    if (email.value.includes("@") && email.value.includes(".")) {
        msgEmail.textContent = "Email válido";
        msgEmail.style.color = "green";
    } else {
        msgEmail.textContent = "Email inválido";
        msgEmail.style.color = "red";
    }
});

//  Validação de senha
senha.addEventListener("keyup", function () {
    if (senha.value.length < 6) {
        msgSenha.textContent = "Senha fraca";
        msgSenha.style.color = "red";
    } else if (senha.value.length <= 10) {
        msgSenha.textContent = "Senha aceitável";
        msgSenha.style.color = "orange";
    } else {
        msgSenha.textContent = "Senha forte";
        msgSenha.style.color = "green";
    }
});

//  Validação ao clicar em cadastrar
botao.addEventListener("click", function () {

    let valido = true;

    // NOME
    if (nome.value.trim() === "") {
        msgNome.textContent = "O campo nome é obrigatório.";
        msgNome.style.color = "red";
        valido = false;
    } else {
        msgNome.textContent = "";
    }

    // EMAIL
    if (email.value.trim() === "") {
        msgEmail.textContent = "O campo email é obrigatório.";
        msgEmail.style.color = "red";
        valido = false;
    }

    // SENHA
    if (senha.value.trim() === "") {
        msgSenha.textContent = "O campo senha é obrigatório.";
        msgSenha.style.color = "red";
        valido = false;
    }

    // TELEFONE
    if (telefone.value.trim() === "") {
        msgTelefone.textContent = "O campo telefone é obrigatório.";
        msgTelefone.style.color = "red";
        valido = false;
    } else {
        msgTelefone.textContent = "";
    }

    // ENDEREÇO
    if (endereco.value.trim() === "") {
        msgEndereco.textContent = "O campo endereço é obrigatório.";
        msgEndereco.style.color = "red";
        valido = false;
    } else {
        msgEndereco.textContent = "";
    }

    // RESULTADO FINAL
    if (valido) {
        mensagem.textContent = "Cadastrado com sucesso!";
        mensagem.style.color = "green";
    } else {
        mensagem.textContent = "";
    }
});