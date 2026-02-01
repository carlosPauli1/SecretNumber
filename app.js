
let numerosChutados = [];
let numeroLimite = 10;
let numeroAleatorio = gerarNumeroAleatorio();
let tentativas = 1;

//  Função Com parametros e sem retorno || Execução de bloco de código simples.
function exibirTexto(tag, texto) {
    let elemento = document.querySelector(tag);
    elemento.innerHTML = texto;
}

exibirTexto('h1', 'Adivinhe o Número!');
exibirTexto('p', 'Tente adivinhar o número que estou pensando entre 1 e 10');

// Função Sem parametros e sem retorno || Execução de bloco de código com argumentos.
function verificarChute() {
    let chute = parseInt(document.querySelector('input').value);

    if (chute === numeroAleatorio) {
        exibirTexto('h1', 'Parabéns! Você acertou o número! 🎉');
        exibirTexto('p', 'Clique em "Novo Jogo" para jogar novamente.');
        document.getElementById('reiniciar').removeAttribute('disabled');
        } else {
        if (chute < numeroAleatorio) {
            exibirTexto('p', 'Tente um número maior!');
        } else {
            exibirTexto('p', 'Tente um número menor!');
        }
    }
    limparInput();
    
}

// Função sem parametros e com retorno || Cálculo e retorno de um valor específico.
function gerarNumeroAleatorio() {
    let numeroChutado = Math.floor(Math.random() * numeroLimite) + 1;
    let quantidadeElementos = numerosChutados.length;

    if (quantidadeElementos >= numeroLimite) {
        numerosChutados = [];
    }

    if (numerosChutados.includes(numeroChutado)) {
        return gerarNumeroAleatorio();
    } else {
        numerosChutados.push(numeroChutado);
        return numeroChutado;
    }
}

// Função para reiniciar o jogo
function reiniciarJogo() {
    numeroAleatorio = gerarNumeroAleatorio();
    exibirTexto('h1', 'Adivinhe o Número!');
    exibirTexto('p', 'Tente adivinhar o número que estou pensando entre 1 e 10');
    document.querySelector('input').value = '';
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
}

// Função para limpar o campo de input
function limparInput() {
    document.querySelector('input').value = '';
}