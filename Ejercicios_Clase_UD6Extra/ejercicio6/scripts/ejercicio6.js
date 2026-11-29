// Referencias a los elementos de la pagina
let nombre = document.getElementById("nombre");
let correo = document.getElementById("correo");
let comentarios = document.getElementById("comentarios");
let btnguardar = document.getElementById("guardar");

// Evento del boton que guarda los datos del formulario en localstorage
btnguardar.addEventListener("click", (event) => {
    event.preventDefault();
    guardarDatos();
});

// Funcion que guarda los datos
function guardarDatos() {
    localStorage.setItem("nombre", nombre.value);
    localStorage.setItem("correo", correo.value);
    localStorage.setItem("comentarios", comentarios.value);
}

// Cada 5 segundos llama a la funcion que guarda los datos
setInterval(guardarDatos, 5000);

// Repoblar el formulario con los datos de localstorage
nombre.value = localStorage.getItem("nombre");
correo.value = localStorage.getItem("correo");
comentarios.value = localStorage.getItem("comentarios");