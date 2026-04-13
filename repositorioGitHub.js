// ATIVIDADE. Jogo de adivinhação:
// Desenvolver uma aplicação de linha de comando utilizando Node.js que desafie o usuário a adivinhar um número secreto gerado aleatoriamente pelo sistema. 
// 1.Gerar um número aleatório. 
// 2.Receber a entrada do usuário. 
// 3.Veriﬁcar se o número está correto. 
// 4.Repetir a etapa 2 e 3. 
// 5.Parar de repetir quando acertar o número.

const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const numeroSecreto = Math.floor(Math.random() * 200) + 1;
console.log("Tente adivinhar o número secreto entre 1 e 200!");

function perguntar() {
  rl.question(" Digite um número: ", (resposta) => {
    const palpite = parseInt(resposta);

    
    if (palpite === numeroSecreto) {
      console.log(" Parabéns! Você acertou o número!");
      rl.close(); 
    } else {
      if (palpite < numeroSecreto) {
        console.log(" O número secreto é MAIOR!");
      } else {
        console.log(" O número secreto é MENOR!");
      }
      perguntar();
    }
  });
}
perguntar();