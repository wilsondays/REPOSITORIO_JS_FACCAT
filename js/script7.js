let meses = parseInt( prompt("Digite a quantidade de meses: "));
let anos = parseInt(prompt("Digite a quantidade de anos: "));
let dias = parseInt(prompt("Digite a quantidade de dias: "));
let totalDias = (anos * 365) + (meses * 30) + parseInt(dias);
alert("A idade dessa pessoa expressa apenas em dias é: " + totalDias + " dias.");