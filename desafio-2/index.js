function numeroDebatalhas() {
    let numeroDeBatalhas = 0;
    while (numeroDeBatalhas <= 100) {
        numeroDeBatalhas = Math.floor(Math.random() * 101) + 1;
    }
    return numeroDeBatalhas;
}

function derrotasEVitorias(batalhas) {
    let vitorias = 0;
    let derrotas = 0;
    for (let i = 0; i < batalhas; i++) {
        let resultado = Math.floor(Math.random() * 2);
        if (resultado === 0) {
            derrotas++;
        } else {
            vitorias++;
        }
    }
    let ranking = vitorias - derrotas;
    return { vitorias, derrotas, ranking };
}

console.log("Numeros de batalha e Ranking do jogador");
let batalhas = numeroDebatalhas();
let resultado = derrotasEVitorias(batalhas);

let classificacao;
if (resultado.ranking <= 10) {
    classificacao = "Ferro";
} else if (resultado.ranking <= 20) {
    classificacao = "Bronze";
} else if (resultado.ranking <= 50) {
    classificacao = "Prata";
} else if (resultado.ranking <= 80) {
    classificacao = "Ouro";
} else if (resultado.ranking <= 90) {
    classificacao = "Diamante";
} else if (resultado.ranking <= 100) {
    classificacao = "Lendário";
} else {
    classificacao = "IMMORTAL";
}

console.log(`O jogador participou de ${batalhas} batalhas, com ${resultado.vitorias} vitorias e ${resultado.derrotas} derrotas, sendo assim, seu ranking é ${classificacao}`);