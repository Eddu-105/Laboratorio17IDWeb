function generarTypeError() {
    try {
        let x = null;
        x.nombre;
    } catch (e) {
        console.log(e.name);    
        console.log(e.message); 
    }
}