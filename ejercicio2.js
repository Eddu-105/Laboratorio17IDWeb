function generarError() {
    try {
        JSON.parse('{ nombre: "Juan" }');
    } catch (e) {
        console.log(e.name);     
        console.log(e.message);  
    }
}