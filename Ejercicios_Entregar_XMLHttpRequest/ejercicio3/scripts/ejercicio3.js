// Referencias a la pagina
let contenido = document.getElementById("contenido");
let seleccion = document.getElementById("desplegable");

// Envento cuando se cambia la seleccion del desplegable
seleccion.addEventListener("change", (event) => {
    // Creo la peticion xmlhttprequest
    const xhr = new XMLHttpRequest();

    // Dependieno de la seleccion indico una pagina u otra
    switch (seleccion.value) {
        case "imagen":
            xhr.open('GET', 'imagen.html');
            break;
        case "texto":
            xhr.open('GET', 'texto.html');
            break;
        case "formulario":
            xhr.open('GET', 'formulario.html');
            break;
    }
    
    // Cuando llegala peticion y es correcta la muestro en el div
    xhr.onload = function () {
        if (xhr.status === 200) {
            contenido.innerHTML = xhr.responseText;
        }
    };

    // Envio la peticion
    xhr.send();
    
})