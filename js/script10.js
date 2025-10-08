let custodeFabrica = parseFloat(prompt("Digite o custo de fábrica do carro: "));
let percentualDistribuidor = 0.28;
let percentualImpostos = 0.45;
let custoFinal = custodeFabrica + (custodeFabrica * percentualDistribuidor) + (custodeFabrica * percentualImpostos);
alert("O custo final ao consumidor é: R$ " + custoFinal.toFixed(2));
