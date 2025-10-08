let inicio = parseInt(prompt("Digite a hora de início do jogo (0-23):"));
let fim = parseInt(prompt("Digite a hora de fim do jogo (0-23):"));
let duracao;
if (fim > inicio) {
    duracao = fim - inicio;
}   else {
    duracao = (24 - inicio) + fim;
}   
alert("A duração do jogo foi de " + duracao + " horas.");