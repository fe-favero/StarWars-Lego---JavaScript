console.log("Olá, JavaScript!");

var userName = 'Fernando Dias';

document.getElementById('user-name').innerHTML = userName;

// Variáveis //

// var nome = 'Mestre Yoda';
// var idade = 100;
// var jedi = true;

// console.log('Nome: ' + typeof nome);
// console.log('Idade: ' + typeof idade);
// console.log('É um Jedi? ' + typeof jedi);

// Operadores Matemáticos //

// var n1 = 7
// var n2 = 2.5

// console.log(typeof n1);
// console.log(typeof n2);

// + para somar
// - para subtrair
// * para multiplicar
// / para dividir

// var total = n1 / n2;

// console.log('Total: ' + total);

// Operadores de Comparação //

// var v1 = 5
// var v2 = '5'

// var resultado = v1 !== v2; // igual a (considerando o tipo)
// console.log('Resultado: ' + resultado);

// Igual (==)
// Retorna verdadeiro se os valores comparados forem iguais.
// 1=='1' //true

// Não igual (!=)
// Retorna verdadeiro se os valores comparados não forem iguais. Esse operador também pode ser chamado de diferente de.
// 4!=1 //true

// Igual estrito (===)
// Esse operador é mais severo, só retorna verdadeiro se o valor e o tipo comparados forem iguais.
// 3==='3' //false
// 3===3 //true

// Não igual estrito (!==)
// Não se engane, esse operador vai retornar verdadeiro se os valores e ou os tipos forem diferentes
// 3!=='3' //true
// 3!==3 //false
// 3!==4 //true

// Maior que (>)
// Compara se o operador da esquerda é maior que o da direita. Caso seja retorna verdadeiro
// 1>2 //false
// 5>3 //true
// 4>'1' //true

// Maior ou igual que (>=)
// Compara se o operador da esquerda é maior ou igual ao da direita. Caso seja retorna verdadeiro
// 1>=2 //false
// 5>=3 //true
// 4>='1' //true
// 2>=2 // true

// Menor que (<)
// Compara se o operador da esquerda é menor que o da direita. Caso seja retorna verdadeiro
// 1<2 //true
// 5<3 //false
// 4<'1' //false    

// Menor ou igual que (<=)
// Compara se o operador da esquerda é menor ou igual ao da direita. Caso seja retorna verdadeiro
// 1<=2 //true
// 5<=3 //false
// 4<='1' //false
// 2<=2 // true

// Funções //

// function soma(n1, n2) {
//     console.log(n1 + n2);
// }

// soma(5, 3);

// function boasVindas (nome) {
//     alert('Seja bem-vindo ao curso de JavaScript, ' + nome + '!');
// }

// boasVindas('Fernando Dias');

// function soma(n1, n2) {
//     return n1 + n2;
// }

// var resultado = soma(7, 3);
// console.log('Resultado da soma: ' + resultado);

// Controle de Fluxos //

// Sendo um cliente correntista do banco
// Posso sacar dinheiro em caixas eletrônicos
// Para poder comprar em lugares que não aceitam cartão de débito ou crédito

// var saldo = 1000;

// function sacarDinheiro(valorSaque) { 
//     var limiteSaque = 700; // Limite máximo para saque em caixas eletrônicos
//     if (valorSaque > saldo) { // Verifica se o valor do saque é maior que o saldo disponível
//         alert('Valor do saque superior ao saldo disponível.'); // Exibe uma mensagem de alerta
//     } else if (valorSaque > limiteSaque) { // Verifica se o valor do saque é maior que o limite permitido
//         alert('Valor do saque superior ao limite permitido para caixas eletrônicos.'); // Exibe uma mensagem de alerta
//     } else { // Se o valor do saque for válido
//         saldo -= valorSaque; // Deduz o valor do saque do saldo disponível
//         console.log('Saque realizado com sucesso. Novo saldo: ' + saldo); // Exibe o novo saldo no console
//     }
// }

// sacarDinheiro(500); // Saque com sucesso
// sacarDinheiro(1001); // Saque com valor superior ao saldo
// sacarDinheiro(701); // Saque com valor máximo permitido

// Cenario 1: Saque com sucesso
// Dado que o meu saldo é de 1000 reais
// Quando eu faço um saque de 500 reais
// Então o valor do saque deve ser deduzido do meu saldo

// Cenario 2: Saque com valor superior ao saldo
// Dado que o meu saldo é de 1000 reais
// Quando eu faço um saque de 1001 reais
// Então não deve deduzir do meu saldo 
// E o sistema deve exibir uma mensagem de alerta informando que o valor superior ao saldo

// Cenario 3: Saque com valor máximo permitido
// Dado que o meu saldo é de 1000 reais
// E o valor máximo permitido para saque em um caixa eletrônico é de 700 reais
// Quando eu faço um saque de 701 reais
// Então não deve deduzir do meu saldo 
// E o sistema deve exibir uma mensagem de alerta informando que o valor máximo para saque foi excedido

//Arrays //

// var gaveteiro = ['Meias', 'Gravatas', 'Documentos', 'Salgadinhos'];

// console.log('Item 1: ' + gaveteiro[0]);

// var personagens = ['Mestre Yoda', 'Luke Skywalker', 'Princesa Leia', 'Darth Vader'];

// personagens.push('C3p0'); // Adiciona um novo personagem ao final do array
// personagens.push('R2D2'); // Adiciona um novo personagem ao final do array
// // personagens.pop(); // Remove o último personagem do array

// personagens =personagens.filter(function(p) {
//     return p !== 'Darth Vader'; // Remove 'Darth Vader' do array
// });

// personagens =personagens.filter(function(p) {
//     return p === 'Mestre Yoda'; // Mantém apenas 'Mestre Yoda' no array 
// });

// console.log('Personagens: ' + personagens);

// Controles de Repetição (Loops) //

// var personagens = ['Mestre Yoda', 'Luke Skywalker', 'Princesa Leia', 'Darth Vader', 'C3p0', 'R2D2'];

// // personagens.forEach(function(p) { // Itera sobre cada personagem no array
// //     console.log('Personagem: ' + p);
// // });

// // for (var i in personagens) { // Itera sobre os índices do array
// //     console.log('Personagem: ' + personagens[i]);
// // }

// for (var i = 0; i < personagens.length; i++) { // Itera sobre os índices do array
//     console.log('Personagem: ' + personagens[i]);
// }

// Objetos //

// var yoda = {
//     nome: 'Mestre Yoda',
//     idade: 100,
//     jedi: true,
//     mostraIdade: function() {
//         console.log(`A idade do ${this.nome} é ${this.idade} anos.`);
//     }
// }
// console.log(yoda);
// yoda.mostraIdade();

// Constantes //

// const nome = 'Darth Vader';
// console.log('Nome: ' + nome);

// // nome = 'Anakin Skywalker'; // This line would cause an error because 'nome' is a constant
// // console.log('Nome: ' + nome);
// console.log('Nome: ' + nome);