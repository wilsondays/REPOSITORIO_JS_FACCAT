let avaliação1 = parseInt(prompt("Digite a nota da 1ª avaliação:"));
let avaliação2 = parseInt(prompt("Digite a nota da 2ª avaliação:"));
let média = (avaliação1 + avaliação2) / 2;
if (média >= 6) {
    alert("Aluno aprovado! Média: " + média);
}else {
    alert("Aluno reprovado! Média: " + média);
}