// Referencias a la pagina
let boton = document.getElementById("boton");
let contenido = document.getElementById("contenedor");
let numero = document.getElementById("numero");

// Evento del boton
boton.addEventListener("click", (event) => {
    event.preventDefault();

    // Llamo a la funcion y gestiono la promesa
    concatenarNombres(parseInt(numero.value))
        .then((valorExito)=>{
            contenido.innerHTML = "<p>"+valorExito +"</p>";
        })
        .catch((valorRechazo) => {
            contenido.innerHTML = "<p>"+valorRechazo +"</p>";
        })
})

// Funcion que gestiona la promesa
function concatenarNombres(tiempo) {

    // Creo la promesa
    const promesa = new Promise((resolve,reject) => {
        if(isNaN(tiempo) || tiempo == 0) {
            reject("Tienes que introducir un numero mayor a 0");
        }
        else{
            contenido.innerHTML = "<p>El temporizador ha empezado</p>";
            setTimeout(() => {
                resolve("El temporizador ha terminado");
            }, tiempo * 1000);
        }
    });

    // Devuelvo la promesa
    return promesa;
}

