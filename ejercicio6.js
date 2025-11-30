function nivel2() {
    try {
        x = null;
        return x.nombre;
    }
    catch (error){
        console.log("Nivel 2 recibió un error:", error.message);
        throw error;
    }
}

function nivel1() {
    try {
        nivel2();
    }
    catch (error){
        console.log("Nivel 1 recibió un error:", error.message);
        throw error;
    }
}

function generarError() {
    try {
        nivel1();
    }
    catch (error){
        console.log("ERROR FINAL capturado en el nivel superior:", error.message);
        
    }
}