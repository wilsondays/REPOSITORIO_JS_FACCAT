let salariofixo = parseFloat(prompt("Digite o salário fixo do funcionário:"));
let vendas = parseFloat(prompt("Digite o total de vendas efetuadas pelo funcionário no mês:"));
if (vendas <= 1500) {
    var comissao = vendas * 0.03;
}
else {
    var comissao = vendas * 0.05;
}   
let salariototal = salariofixo + comissao;
alert("O salário total do funcionário é: R$ " + salariototal.toFixed(2));
