// Referencias a la pagina
let boton = document.getElementById("boton");
let contenido = document.getElementById("contenedor");
let nombre = document.getElementById("nombre");

// Evento del boton
boton.addEventListener("click", (event) => {
    event.preventDefault();

    // Llamo a la funcion y gestiono la promesa con 3 then
    concatenarNombres(nombre.value)
        .then((valorExito) => {
            return valorExito + " UwU ";
        })
        .then((respuesta) => {
            return "Mr. " + respuesta;
        })
        .then((respuesta) => {
            contenido.innerHTML = "<p>Tu nombre final es: " + respuesta + "</p>";
        })
        .catch((valorRechazo) => {
            contenido.innerHTML = "<p>" + valorRechazo + "</p>";
        })
})

// Funcion que gestiona la promesa
function concatenarNombres(nombre) {

    // Creo la promesa
    const promesa = new Promise((resolve,reject) => {  
        if(nombre.trim() == "") {
            reject("No has introducido ningun nombre");
        }
        else {
            resolve(nombre);
        }
    });

    // Devuelvo la promesa para gestionarla desde la llamada de la funcion
    return promesa;
}

