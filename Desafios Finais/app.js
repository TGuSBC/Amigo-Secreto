// Desafio 1 //

let btnD1 = document.getElementById('verificarD1');

function verificarD1 (numeroinput){

        if (numeroinput > 0){
            return 'positivo';
        } else if (numeroinput < 0) {
            return 'negativo';
        } else {
            return 'zero';
        }
    }

btnD1.addEventListener('click', () =>{
    let numeroPNZ = document.getElementById('verificarPNZ').value;

        if (numeroPNZ.trim() === ''){
        alert('adicione um numero');
        return
    }

    let numeroNumero = Number(numeroPNZ);

        if (isNaN(numeroNumero)){
        alert('digite apenas numeros');
        return
    }

    let resultado = verificarD1(numeroNumero);
    console.log(resultado);
});

// Desafio 2 //

function verificarIdade (idade){
    if(idade >= 18){
        return 'maior de idade';
    } else {
        return 'menor de idade'
    }
}

let btnD2 = document.getElementById('verificarD2');

btnD2.addEventListener('click', () =>{
    let idade = document.getElementById('inputIdade').value;

    if (idade.trim() === ''){
        alert('coloque uma idade');
        return;
    }

    let idadeNum = Number(idade);

    if (isNaN(idadeNum)){
        alert('apenas numeros');
        return;
    }

    let resultadoD2 = verificarIdade(idadeNum);
    console.log(resultadoD2);
});

// Desafio 3 //

function stringVazia (strVazia){
    if(strVazia.trim() === ''){
        return 'é uma string vazia';
    } else {
        return 'nao esta vazia';
    }
}

let btnD3 = document.getElementById('verificarD3');

btnD3.addEventListener('click', () =>{
    let inputStrVazia = document.getElementById('inputD3').value;

    let resultadoD3 = stringVazia(inputStrVazia);
    console.log(resultadoD3);
});

// Desafio 4 //

function anoBissexto(ano366){
    if ((ano366 % 4 === 0 && ano366 % 100 !== 0) || ano366 % 400 === 0){
        return 'bissexto'
    } else {
        return 'normal'
    }
}

let btnD4 = document.getElementById('verificarD4');

btnD4.addEventListener('click', () =>{
    let input366 = document.getElementById('inputD4').value;

    if (input366.trim() === ''){
        alert('adicione um ano');
        return;
    }

    if(input366.length !== 4){
        alert('ano invalido');
        return;
    }

    let NInput366 = Number(input366);

    if(isNaN(NInput366)){
        alert('adicione apenas numeros');
        return;
    }

    if(!Number.isInteger(NInput366)){
        alert('apenas numeros inteiros');
        return;
    }

    if(NInput366 < 1582){
        alert('apenas ano acima de 1582');
        return;
    }

    let resultadoD4 = anoBissexto(NInput366);
    console.log(resultadoD4);
});

// Desafio 5 //
// Faltou interromper se nao for um numero valido //

function calcularMedia(media1, media2){
    let mediaT = (media1 + media2) / 2;
    return mediaT;
}

let btnD5 = document.getElementById('verificarD5');

btnD5.addEventListener('click', () =>{
    let sNum1D5 = document.getElementById('input1D5').value;
    let sNum2D5 = document.getElementById('input2D5').value;

    if(sNum1D5.trim() === '' || sNum2D5.trim() === ''){
        alert('adicione os numeros');
        return;
    }

    let num1D5 = Number(sNum1D5);
    let num2D5 = Number(sNum2D5);

    if (isNaN(num1D5) || isNaN(num2D5)){
        alert('apenas numeros');
        return;
    }

    let resultadoD5 = calcularMedia(num1D5, num2D5);
    console.log(resultadoD5);
});

// Desafio 6 //

function contaString(str){
        return `${str.length}`;
}

let btnD6 = document.getElementById('verificarD6');

btnD6.addEventListener('click', () =>{
    let inputStr = document.getElementById('inputD6').value;

    if(inputStr.trim() === ''){
        alert('escreva algo');
        return;
    }

    // /^[A-Za-z]+$/ → garante que só existam letras de A a Z.
    // .test(...) → verifica se a string bate com o padrão.
    // ! → inverte o resultado, então entra no if quando não for apenas letras.

    if(!/^[A-Za-z]+$/.test(inputStr.trim())){
        alert('apenas letras')
        return;
    }

    // nao esta totalmente correto pois se fosse digitado 123Gustavo, os numeros seriam aceitos
    // if(!isNaN(inputStr)){
    //     alert('apenas letras');
    //     return;
    // }

    let resultadoD6 = contaString(inputStr);
    console.log(resultadoD6);

});

// Desafio 7 e 8//

function verificaArray(array1, array2){
    if(array1.includes(array2)){
        return(`inclui: ${array2}`);
    } else {
        return(`Não inclui: ${array2}`);
    }
}


let btnD7 = document.getElementById('verificarD7');

btnD7.addEventListener('click', () =>{
    let elementStr = document.getElementById('input1D7').value;
    let buscaStr = document.getElementById('input2D7').value;

    if(elementStr.trim() === '' || buscaStr.trim() === ''){
        alert('adione algum texto');
        return;
    }

    if(!/^[A-Za-z]+$/.test(elementStr.trim()) || !/^[A-Za-z]+$/.test(buscaStr.trim())){
        alert('apenas letras')
        return;
    }

    let resultadoD7 = verificaArray(elementStr, buscaStr);
    console.log(resultadoD7);

});

// Desafio 9 //

function verificarArray2(arrayPronto, buscaArray){
        if(arrayPronto.includes(buscaArray)){
            return `inclui ${buscaArray}`;
        } else {
            return `nao inclui ${buscaArray}`;
        }
}
    let arrayS = ['azul','preto','verde'];

    let btnD9 = document.getElementById('verificarD9');

    btnD9.addEventListener('click', () =>{
        let respostaD9 = prompt('busca do array');

        
    let resutladoD9 = verificarArray2(arrayS, respostaD9);
    console.log(resutladoD9);
    });


// Desafio 10 //

function verificaAluno(arrayAluno, alunoBuscado){

    for (let i = 0; i < arrayAluno.length; i++){
        let arrayAlunoM = arrayAluno[i].nome.toUpperCase();

        if(arrayAlunoM === alunoBuscado){
            return `${arrayAlunoM} esta presente`
        }
    }
    return 'aluno nao encontrado';
}

let objAluno1 = {
    nome: 'Gustavo',
    idade: 21,
    sala: '1A'
}
let objAluno2 = {
    nome: 'Ana',
    idade: 21,
    sala: '1A'
}
let objAluno3 = {
    nome: 'Julia',
    idade: 20,
    sala: '1A'
}

let listaAlunos = [objAluno1, objAluno2, objAluno3];

let btnD10 = document.getElementById('verificarD10');

btnD10.addEventListener('click', () =>{
    let buscaAluno = prompt('nome do aluno').toUpperCase();

    let resultadoD10 = verificaAluno(listaAlunos, buscaAluno);
    console.log(resultadoD10);
});

// Desafio 11 // 

function somaParMultImpar(arrayNumeros){
    let numPar = 0;
    let numImpar = 1;

    for(let i = 0; i < arrayNumeros.length; i++){
        if(arrayNumeros[i] % 2 === 0){
            numPar += arrayNumeros[i];
        } else  {
            numImpar *= arrayNumeros[i];
        }
    }

    let resultadoFinalD11 = [numPar, numImpar];

    return resultadoFinalD11;
}

let arrayNumerico = [1, 2, 3, 4, 5, 6, 7, 8, 9 ,10];

let btnD11 = document.getElementById('verificarD11');

btnD11.addEventListener('click', () =>{
    let resultado = (somaParMultImpar(arrayNumerico));
    alert('soma dos pares: ' + resultado[0] + '\nproduto dos impares: ' + resultado[1]);
});
