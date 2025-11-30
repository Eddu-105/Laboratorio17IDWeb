function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function procesarLista(lista) {
    for (const num of lista) {
        const tiempo = Math.random() * (1500 - 500) + 500;
        await esperar(tiempo);
        console.log(`Procesando ${num}...`);
    }
    return "Proceso completado";
}

async function procesar() {
    const lista = [5, 10, 15, 20];
    const p = document.getElementById("resultado");
    p.textContent = "Procesando...";
    const mensaje = await procesarLista(lista);
    p.textContent = mensaje;
}