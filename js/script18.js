let anoatual = parseInt(prompt("Digite o ano atual:"));
let anonascimento = parseInt(prompt("Digite o ano de nascimento:"));
let idade = anoatual - anonascimento;
if (idade < 16) {
    alert("Você não pode votar este ano!!");
}else {
    if (idade >= 16 && idade < 18) {
        alert("Você pode votar este ano, mas não é obrigatório!");
    }else {
        alert("Você pode votar este ano e é obrigatório!");
    }
}
