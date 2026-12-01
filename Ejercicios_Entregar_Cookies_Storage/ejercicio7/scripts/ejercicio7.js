// Referencias a los elementos de la pagina
let iniciar = document.getElementById("iniciar");
let nombre = document.getElementById("nombre");
let formu = document.getElementById("formu");
let contenido = document.getElementById("contenido");

// Evento del boton que guarda en sessionstorage el nombre
iniciar.addEventListener("click", (event) => {
    event.preventDefault();
    sessionStorage.setItem("usuario", nombre.value);
    cargarNombre();
})

// Funcion que carga el mensaje de bienvenida si existe el usuario en sesisonstorage
function cargarNombre() {
    if(sessionStorage.getItem("usuario") != null) {
        formu.style.display = "none";

        let h2 = document.createElement("h2");
        h2.textContent = "Bienvenido, " + sessionStorage.getItem("usuario");

        contenido.appendChild(h2);
        contenido.style.display = "block";
    }
}

cargarNombre();