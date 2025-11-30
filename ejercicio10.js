function procesarLista(lista, callbackFinal) {
    let procesados = 0;

    lista.forEach(num => {
        const tiempo = Math.random() * (1500 - 500) + 500;

        setTimeout(() => {
            console.log(`Procesando ${num}...`);

            procesados++;

            if (procesados === lista.length) {
                callbackFinal("Proceso completado");
            }
        }, tiempo);
    });
}

function callbackFinal(mensaje) {
    console.log(mensaje);
    const estado = document.getElementById("estado");
    estado.textContent = mensaje;
}

function ejecutarProceso() {
    const numeros = [5, 10, 15, 20, 25];
    document.getElementById("estado").textContent = "Procesando lista...";
    procesarLista(numeros, callbackFinal);
}