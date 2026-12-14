// Referencias a la pagina
let boton = document.getElementById("boton");
let contenido = document.getElementById("contenedor");
let numero = document.getElementById("numero");

// Evento del boton
boton.addEventListener("click", (event) => {
    event.preventDefault();

    // Llamo a la funcion y gestiono la promesa con 3 then
    concatenarNombres(parseInt(numero.value))
        .then((valorExito) => {
            contenido.innerHTML = "<p>El cuadrado es: " + valorExito + "</p>";
        })
        .catch((valorRechazo) => {
            contenido.innerHTML = "<p>" + valorRechazo + "</p>";
        });
})

// Funcion que gestiona la promesa
function concatenarNombres(numInicio) {

    // Creo la promesa que la devuelvo en 2 segundos
    const promesa = new Promise((resolve,reject) => {  
        if(isNaN(numInicio)) {
            reject("No has introducido un numero");
        }
        else {
            contenido.innerHTML = "<p>Calculando...</p>";
            setTimeout(() => {
                resolve(numInicio * numInicio);
            }, 2000);
        }
        
    });

    // Devuelvo la promesa para gestionarla desde la llamada de la funcion
    return promesa;
}