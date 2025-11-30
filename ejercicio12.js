function cargarUsuario() {
    return new Promise((resolve) => {

        const tiempo = Math.random() * (1500 - 800) + 800;
        setTimeout(() => {

            const usuario = {
                id: "01",
                nombre: "Osmeyer"
            };

            resolve(usuario);

        }, tiempo);
    });
}

function ejecutar() {
    cargarUsuario().then(usuario => {
        document.getElementById("resultado").textContent =
            `Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`;
    });
}