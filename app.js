let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor');
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior');
        }
        tentativas++;
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    }else{
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true)
}


/*
listaFrutas = ['maça', 'uva', 'banana'];
console.log(listaFrutas[0]);

listaFrutas.push("Morango"); push adiciona um novo elemnento no array 
console.log(listaFrutas);

listaFrutas.pop(); pop Para remover o último elemento, você pode usar o método pop. 
console.log(listaFrutas);
*/

/*exercicios array 

Crie uma lista vazia, com o nome listaGenerica.

R:
listaGenerica = [];
console.log(listaGenerica);

Crie uma lista de linguagens de programação chamada linguagensDeProgramacao 
com os seguintes elementos: 'JavaScript','C','C++', 'Kotlin' e 'Python'.
R:
listaLinguagens = ['JavaScript','C','C++', 'Kotlin' ,'Python'];
console.log(listaLinguagens);

Adicione à lista linguagensDeProgramacao os
 seguintes elementos: 'Java', 'Ruby' e 'GoLang'.
R:
listaLinguagens.push('Java', 'Ruby' , 'GoLang');
console.log(listaLinguagens);

Crie uma lista com 3 nomes e exiba no console apenas o primeiro elemento.
R:
nomeLista = ['sergio', 'jessica', 'leo'];
console.log(nomeLista[0]);

Crie uma lista com 3 nomes e exiba no console apenas o segundo elemento.
R:
nomeLista = ['sergio', 'jessica', 'leo'];
console.log(nomeLista[1]);

Crie uma lista com 3 nomes e exiba no console apenas o último elemento.
R:
nomeLista = ['sergio', 'jessica', 'leo'];
console.log(nomeLista[2]);
*/