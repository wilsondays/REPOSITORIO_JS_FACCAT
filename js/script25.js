let numerodaconta = parseInt(prompt("Digite o número da conta do cliente:"));
let saldo = parseFloat(prompt("Digite o saldo do cliente:"));
let debito = parseFloat(prompt("Digite o débito do cliente:"));
let credito = parseFloat(prompt("Digite o crédito do cliente:"));
let saldoatual = saldo - debito + credito;

document.write("<h2>Resultado:</h2>");
document.write("<p>Número da conta: " + numerodaconta + "</p>");
document.write("<p>Saldo atual: R$ " + saldoatual.toFixed(2) + "</p>");
if (saldoatual >= 0) {
    document.write("<p>Saldo Positivo</p>");
}
else {
    document.write("<p>Saldo Negativo</p>");
}
