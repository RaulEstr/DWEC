// Referencias a los elementos de la pagina
let nombre = document.getElementById("nombre");
let apellido = document.getElementById("apellido");
let estado = document.getElementById("estado");
let btnguardar = document.getElementById("guardar");

// Evento del boton que guarda los datos del formulario en localstorage
btnguardar.addEventListener("click", (event) => {
    event.preventDefault();
    localStorage.setItem("nombre", nombre.value);
    localStorage.setItem("apellido", apellido.value);
    localStorage.setItem("estado", eestado.value);
    location.reload();
})

// Repoblar el formulario con los datos de localstorage
nombre.value = localStorage.getItem("nombre");
apellido.value = localStorage.getItem("apellido");
estado.value = localStorage.getItem("estado");