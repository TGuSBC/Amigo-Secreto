let listaAmigosIncluidos = [];

let input1 = document.getElementById('nome');

let btnAdicionar = document.getElementById('adicionar');
let boxAmigos = document.querySelector('.box');

let btnSortear = document.getElementById('sortear');
let resultado = document.querySelector('.resultado');

let btnReiniciar = document.getElementById('reiniciar');

btnAdicionar.addEventListener('click', () => {
    let adicionarAmigo = input1.value.toUpperCase();

    if(adicionarAmigo.trim() === ''){
        alert(`o input nao pode estar vazio`);
        return
    } 


    if(listaAmigosIncluidos.includes(adicionarAmigo)){
        alert(`nome ja adicionado`);
        return
    }

    listaAmigosIncluidos.push(adicionarAmigo);
    input1.value = '';

    atualizarLista();
});

function atualizarLista() {
    boxAmigos.innerHTML = ''; // limpa antes de recriar

    listaAmigosIncluidos.forEach((nome, index) => {
        let p = document.createElement('p');
        p.textContent = `${nome} ❌`;
        p.style.cursor = 'pointer';
        p.style.width = 'fit-content';

        p.addEventListener('click', () => {
            listaAmigosIncluidos.splice(index, 1);
            atualizarLista();
        });

        boxAmigos.appendChild(p);
    });
}

btnSortear.addEventListener('click', () => {
    if (listaAmigosIncluidos.length === 0 || listaAmigosIncluidos.length < 2) {
        alert('Adicione 2 nomes');
        return;
    }

    embaralha(listaAmigosIncluidos);

    let resultadoArrumado = document.createElement('div');

    resultado.style.display = 'flex';

    for(let i = 0; i < listaAmigosIncluidos.length; i++){
        let proximoIndice = (i + 1) % listaAmigosIncluidos.length;

        let listaSorteados = document.createElement('p');

        listaSorteados.textContent =
            listaAmigosIncluidos[i] + ' ➝ ' + listaAmigosIncluidos[proximoIndice];

        resultadoArrumado.appendChild(listaSorteados);
}

resultado.appendChild(resultadoArrumado);
});


function embaralha(lista) {
    for (let indice = lista.length; indice; indice--) {
        const indiceAleatorio = Math.floor(Math.random() * indice);

        [lista[indice - 1], lista[indiceAleatorio]] =
        [lista[indiceAleatorio], lista[indice - 1]];
    }
}

btnReiniciar.addEventListener('click', () =>{
    listaAmigosIncluidos = [];
    input1.value = '';
    boxAmigos.textContent = '';
    resultado.innerHTML = '';
    resultado.style.display = 'none'
});







        // errado a concatenaÇão Nunca sobrescreva a variável que guarda o elemento, Você cria o elemento → configura ele → anexa
        // listaSorteados = listaSorteados.textContent = '-->' + listaAmigosIncluidos[i] + listaAmigosIncluidos[proximoIndice] ;


        // modo do curso alura
        // sorteados.innerHTML = sorteados.innerHTML + listaAmigosIncluidos[i] + '-->' + listaAmigosIncluidos[proximoIndice] + '<br>'

    //     if(i == listaAmigosIncluidos.length - 1){
    //     sorteados.innerHTML = sorteados.innerHTML + listaAmigosIncluidos[i] + '-->' + listaAmigosIncluidos[0 + 1] + '<br>'
    //     } else{
    //     sorteados.innerHTML = sorteados.innerHTML + listaAmigosIncluidos[i] + '-->' + listaAmigosIncluidos[i + 1] + '<br>'
    // }





