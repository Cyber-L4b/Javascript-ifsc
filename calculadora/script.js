function adicionar(valor) {
    document.querySelector('.item').value += valor;
}

function limpar() {
    document.querySelector('.item').value = '';
}

function calcular() {
    let visor = document.querySelector('.item');

    visor.value = eval(visor.value);
}