function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function cargarMensaje() {
    await esperar(1000);
    return "Mensaje cargado";
}

async function mostrarMensaje() {
    const res = document.getElementById("resultado");
    res.textContent = "Cargando...";
    const mensaje = await cargarMensaje();
    res.textContent = mensaje;
}