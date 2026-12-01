// Referencias a los elementos de la pagina
let satisfaccion = document.getElementById("satisfaccion");
let enviar = document.getElementById("enviar");
let formu = document.getElementById("formu");
let contenido = document.getElementById("contenido");

// Evento del boton que guarda en sesion la satisfaccion elegida
enviar.addEventListener("click", (event) => {
    event.preventDefault();
    sessionStorage.setItem("satisfaccion", satisfaccion.value);
    formu.style.display = "none";

    let h2 = document.createElement("h2");
    h2.textContent = "Gracias por realizar la encuesta";

    contenido.appendChild(h2);
    contenido.style.display = "block";
});

// Al recargar la pagina deje seleccinado el valor de sessionstorage
if(sessionStorage.getItem("satisfaccion") != null) {
    satisfaccion.value = sessionStorage.getItem("satisfaccion");
}