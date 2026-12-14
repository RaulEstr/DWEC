// Referencias a la pagina
let boton = document.getElementById("boton");
let contenido = document.getElementById("contenedor");
let archivo = document.getElementById("archivo");

// Evento del boton
boton.addEventListener("click", (event) => {
    event.preventDefault();

    // Llamo a la funcion y gestiono la promesa
    concatenarNombres(archivo.value)
        .then((valorExito) => {
            contenido.innerHTML = "<p>"+valorExito+"</p>";
        })
        .catch((valorRechazo) => {
            contenido.innerHTML = "<p>"+valorRechazo+"</p>";
        });
})

// Funcion que gestiona la promesa
function concatenarNombres(nomArchivo) {
    // Creo la promesa
    const promesa = new Promise((resolve,reject) => {  
        setTimeout(() => {
            if(nomArchivo == "error.txt" || nomArchivo == "") {
                reject("Error, el archivo no es correcto")
            }
            else{
                resolve("Archivo correcto");
            } 
        }, 2000);
    });

    // Devuelvo la promesa para gestionarla desde la llamada de la funcion
    return promesa;
}

