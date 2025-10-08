let nome = prompt("Digite seu nome: ")
let sexo = prompt("Digite seu sexo (M/F): ")
let altura = parseFloat(prompt("Digite sua altura (em metros): "))
let peso_ideal;
if (sexo.toUpperCase() == "M") {
    peso_ideal = (72.7 * altura) - 58;
    alert(nome + ", seu peso ideal é: " + peso_ideal.toFixed(2) + " kg.");
}
else {
    if (sexo.toUpperCase() == "F") {
        peso_ideal = (62.1 * altura) - 44.7;
        alert(nome + ", seu peso ideal é: " + peso_ideal.toFixed(2) + " kg.");
    } else {
        alert("Sexo inválido. Por favor, digite 'M' para masculino ou 'F' para feminino.");
    }
}
