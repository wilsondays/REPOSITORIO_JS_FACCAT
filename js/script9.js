let salarioatual = parseFloat(prompt("Digite o salário mensal atual do funcionário: "));
let percentualReajuste = parseFloat(prompt("Digite o percentual de reajuste (por exemplo, 10 para 10%): "));
let novoSalario = salarioatual + (salarioatual * (percentualReajuste / 100));
alert("O valor do novo salário é: R$ " + novoSalario.toFixed(2));
