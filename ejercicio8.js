function cargarUsuario(fnCallback) {
    let tiempo = Math.random()*(1500-800) + 800;
    setTimeout(fnCallback, tiempo);
}

function fnCallback() {
    let usuario = {
        nombre: "Osmeyer",
        id: "01"
    };
    console.log(`Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`)
}