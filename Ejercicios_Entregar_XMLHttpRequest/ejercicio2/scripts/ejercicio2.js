// Referencias a los elementos de la pagina
let boton = document.getElementById("boton");
let contenido = document.getElementById("contenido");

// Evento del boton
boton.addEventListener("click", (event) => {
    event.preventDefault();
    // Vacio el contenido
    contenido.innerHTML = "";
    
    // Creo la peticion al archivo
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'archivo.txt');

    // Cuando llega al estado 4, muestro el contenido en el div
    xhr.onload = function () {
        if (xhr.status === 200) {
            contenido.innerText = xhr.responseText;
        }
    };

    // Envio la peticion
    xhr.send();
})

