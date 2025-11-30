function generarError() {
    try {console.log( x );} 
    catch (e) {console.log("falló");} 
    finally {console.log("siempre se ejecuta");}
}
