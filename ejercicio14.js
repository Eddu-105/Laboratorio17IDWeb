function procesarLista(lista) {

    const promesas = lista.map(num => {
        return new Promise(resolve => {
            const tiempo = Math.random() * (1500 - 500) + 500;
            setTimeout(() => {
                console.log(`Procesando ${num}...`);
                resolve();
            }, tiempo);
        });
    });

    return Promise.all(promesas).then(() => {
        return "Proceso completado";
    });
}

function ejecutar() {
    const numeros = [10, 20, 30, 40, 50];
    const salida = document.getElementById("resultado");

    procesarLista(numeros).then(mensaje => {
        salida.textContent = mensaje;
    });
}