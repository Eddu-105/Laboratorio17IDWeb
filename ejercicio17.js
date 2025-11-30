function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function dividirAsync(a, b) {
    await esperar(1500);
    if (b === 0) {
        throw new Error("No se puede dividir entre cero");
    }
    return a / b;
}

async function ejecutarDivision() {
    const a = Number(document.getElementById("a").value);
    const b = Number(document.getElementById("b").value);
    const p = document.getElementById("resultado");

    p.textContent = "Procesando...";

    try {
        const resultado = await dividirAsync(a, b);
        p.textContent = `Resultado: ${resultado}`;
    } catch (error) {
        p.textContent = "ERROR: " + error.message;
    }
}