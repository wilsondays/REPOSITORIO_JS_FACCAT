let eleitores = parseInt(prompt("Digite o número total de eleitores do município: "));
let votosBrancos = parseInt(prompt("Digite o número de votos brancos: "));
let votosNulos = parseInt(prompt("Digite o número de votos nulos: "));
let votosValidos = parseInt(prompt("Digite o número de votos válidos: "));
let percBrancos = (votosBrancos / eleitores) * 100;
let percNulos = (votosNulos / eleitores) * 100;
let percValidos = (votosValidos / eleitores) * 100;
alert("Percentual de votos brancos: " + percBrancos.toFixed(2) + "%\n" +
      "Percentual de votos nulos: " + percNulos.toFixed(2) + "%\n" +
      "Percentual de votos válidos: " + percValidos.toFixed(2) + "%");
