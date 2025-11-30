function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function cargarUsuario() {
    const tiempo = Math.random() * (1500 - 800) + 800;
    await esperar(tiempo);
    return {
        id: "01",
        nombre: "Osmeyer"
    };
}

async function mostrarUsuario() {
    const p = document.getElementById("resultado");
    p.textContent = "Cargando usuario...";
    const usuario = await cargarUsuario();
    p.textContent = `Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`;
}