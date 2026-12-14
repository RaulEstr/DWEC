// Referencias a la pagina
let boton = document.getElementById("boton");
let contenido = document.getElementById("contenedor");


boton.addEventListener("click", (event) => {
    // Creo la peticion xmlhttprequest
    const xhr = new XMLHttpRequest();

    // Envio la peticion get a un servidor inexistente para forzar que vaya al onerror
    xhr.open('GET', 'https://paginaquenoexiste.com');

    // Muestro en el div el resultado de la peticion
    xhr.onload = ()=> {
        if(xhr.status == 200) {
            contenido.innerHTML = xhr.responseText;
        }
    };

    // Si hay algun error, muestro un mensaje
    xhr.onerror = function() {
        contenido.innerHTML = "Ha ocurrido un error"
    }

    // Envio la peticion
    xhr.send();
})