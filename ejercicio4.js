function validarEdad(){
    let edad = Number(document.getElementById("inputEdad").value);

    try{
        if(edad < 0 || isNaN(edad)){
            throw new Error("Edad inválida.");
        }
        console.log("Edad válida");
    }
    catch (e) {
        console.log(e.message)
    }
}

