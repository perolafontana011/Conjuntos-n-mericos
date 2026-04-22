function calcularMedia(numeros){ // cria a function e passa como parametro variavel numeros
    let soma = 0; // zera a variavel
    let totalNumeros = numeros.length; // 3 numeros 10, 20, 30
    for (let i = 0; i < totalNumeros; i ++){ // inicia variavel do zero e pergunta se é menor que 3
        soma += numeros[i]; // soma recebe variavel numeros somando as posições [i] sendo que o for só vai até 3
        console.log(i); // só para mostrar na tela as posições de i (ou seja do laço FOR)
        console.log(numeros);// só para mostrar que esta sendo armazenado
    };
    return soma / totalNumeros;
}
console.log(calcularMedia([10, 20, 30])) // saida: 20