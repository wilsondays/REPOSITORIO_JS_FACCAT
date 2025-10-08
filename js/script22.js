let cargahoraria = parseInt(prompt("Digite o número de horas trabalhadas no mês:"));
let salarioporhora = parseFloat(prompt("Digite o valor do salário por hora:"));
let salariototal;   
if (cargahoraria > 160) {
    let horasextras = cargahoraria - 160;
    salariototal = (160 * salarioporhora) + (horasextras * salarioporhora * 1.5);
}
else {
    salariototal = cargahoraria * salarioporhora;
}
alert("O salário total do funcionário é: R$ " + salariototal.toFixed(2));
