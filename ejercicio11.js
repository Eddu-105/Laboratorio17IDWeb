function cargarMensaje() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Mensaje cargado");
        }, 1000);
    });
}

function mostrarMensaje() {
    cargarMensaje().then(mensaje => {
        document.getElementById("resultado").textContent = mensaje;
    });
}