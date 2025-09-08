//funcion para buscar dos indices en una lista que sumen un numero destino
// quise realizar validaciones previos debido a que en la vida real los datos no siempre son los esperados
// y es importante manejar esos casos para evitar errores en la ejecución del código.
// el control de errores ayuda a mejorar la robustez y confiabilidad del programa.
// y es muy importante que la funcion 'funcione' con datos correctos
// y que informe adecuadamente cuando los datos no son correctos

const enterDestinations = (lista, numDestino) => {

    if (!Array.isArray(lista)) {
        console.error('El primer parámetro debe ser una lista de números.');
        return;
    }
    if (typeof numDestino !== 'number') {
        console.error('El número destino debe ser un número válido.');
        return;
    }
    if (lista.length < 2) {
        console.error('La lista debe contener al menos dos números.');
        return;
    }

    if (!lista.every((item) => typeof item === 'number' && Number.isInteger(item))) {
        console.error('Todos los elementos de la lista deben ser números enteros.');
        return;
    }

    const maximo = sumMax(lista);
    console.log('Máximo alcanzable con dos valores:', maximo);

    if (numDestino > maximo) {
        console.warn(`El número destino (${numDestino}) es mayor que la suma máxima posible (${maximo}).`);
        return;
    }

    buscarCombinacion(lista, numDestino);

    console.warn(`No se encontró ninguna combinación que sume ${numDestino}.`);
    return null;
};

const sumMax = (lista) => {
    const ordenada = [...lista].sort((a, b) => b - a);
    return ordenada[0] + ordenada[1];
};
const buscarCombinacion = (lista, numDestino) => {
    for (let i = 0; i < lista.length; i++) {
        for (let j = i + 1; j < lista.length; j++) {
            if (lista[i] + lista[j] === numDestino) {
                console.log(`Los índices que suman ${numDestino} son: [${i}, ${j}] → (${lista[i]} + ${lista[j]})`);
                return [i, j];
            }
        }
    }
}
enterDestinations([60, 9, 30, 5], 64);