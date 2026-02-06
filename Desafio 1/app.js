let minhaLista = [1, 2, 3];
let outraLista = [4, 5, 6];


let novaLista = minhaLista.concat(outraLista);

console.log(novaLista);

novaLista.pop();

console.log(novaLista);


function embaralha(lista) {
    for (let indice = lista.length; indice; indice--) {
        const indiceAleatorio = Math.floor(Math.random() * indice);

        [lista[indice - 1], lista[indiceAleatorio]] =
        [lista[indiceAleatorio], lista[indice - 1]];
    }
}

embaralha(novaLista);

function removerDuplicatas(novaLista){
    let ultimaLista = [];

    novaLista.forEach(numero => {
        if (!ultimaLista.includes(numero)) {
            ultimaLista.push(numero);
        } 
    });
    return ultimaLista
}

let resultadoFinal = removerDuplicatas(novaLista);
console.log(resultadoFinal);



