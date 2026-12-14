// Referencias a la pagina
let boton = document.getElementById("boton");
let contenido = document.getElementById("contenedor");

boton.addEventListener("click", () => {
    // Creo la peticion xmlhttprequest
    const xhr = new XMLHttpRequest();

    // Envio la peticion get al archivo
    xhr.open('GET', 'texto.html');

    // Cuando llegala peticion y es correcta la muestro en el div
    xhr.onload = function () {
        if (xhr.status === 200) {
            contenido.innerHTML = xhr.responseText;
        }
    };

    // Envio la peticion
    xhr.send();
})