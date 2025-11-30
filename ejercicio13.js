function dividirAsync(a, b) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (b === 0) {reject(new Error("No se puede dividir entre cero"));} 
            else {resolve(a / b);}

        }, 1500);
    });
}

function ejecutarDivision() {
    const a = Number(document.getElementById("a").value);
    const b = Number(document.getElementById("b").value);

    dividirAsync(a, b)
        .then(resultado => {
            console.log("Resultado: " + resultado);
        })
        .catch(error => {
            console.log("ERROR: " + error.message);
        });
}