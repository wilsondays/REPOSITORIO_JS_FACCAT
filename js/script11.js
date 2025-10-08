let salariofixo = parseFloat(prompt("Digite o salário fixo do vendedor: "));
let comissaofixa = parseFloat(prompt("Digite o valor que ele recebe por carro vendido: "));
let numCarrosVendidos = parseInt(prompt("Digite o número de carros vendidos pelo vendedor: "));
let valorTotalVendas = parseFloat(prompt("Digite o valor total das vendas efetuadas pelo vendedor: "));
let comissaoSobreVendas = valorTotalVendas * 0.05;
let salarioFinal = salariofixo + (comissaofixa * numCarrosVendidos) + comissaoSobreVendas;
alert("O salário final do vendedor é: R$ " + salarioFinal.toFixed(2));
