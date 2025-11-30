function cargarMensaje(fnCallback) {
    setTimeout(fnCallback, 1000);
}

function fnCallback() {
    console.log("Mensaje cargado");
}