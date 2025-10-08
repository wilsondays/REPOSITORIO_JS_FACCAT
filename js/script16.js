let maças = parseInt(prompt("Digite a quantidade de maçãs compradas:"));
let custo;
if (maças < 12) {
    custo = maças * 1.30;
}else {
    custo = maças * 1.00;
}
alert("O custo total da compra é: R$ " + custo.toFixed(2));
