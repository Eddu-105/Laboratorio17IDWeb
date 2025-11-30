function calcular() {
    const numerador = Number(document.getElementById("numerador").value);
    const denominador = Number(document.getElementById("denominador").value);

    dividirAsync(numerador, denominador, fnCallback);
}

function dividirAsync(numerador, denominador, fnCallback) {
    setTimeout(() => {
        if (denominador === 0) {
            fnCallback(new Error("No se puede dividir entre cero"), null);
        } else {
            fnCallback(null, numerador / denominador);
        }
    }, 1500);
}

function fnCallback(error, resultado) {
    if (error) {
        console.log("Ocurrió un error:", error.message);
    } else {
        console.log("Resultado:", resultado);
    }
}