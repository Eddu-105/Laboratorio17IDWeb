function generarError() {
    let num1, num2;
    num1 = parseFloat(prompt("Ingrese un número"));
    num2 = parseFloat(prompt("Ingrese un número"));

    try{
        let resultado = dividir(num1, num2);
        console.log("Resultado: " + resultado);
    }   catch(error){
        console.log("Ocurrió un error:", error.message);
    }
}

const dividir = (a, b) => {
    if (b===0) {
        throw new Error("No se puede dividir entre cero.");
    }
    return a/b;
};