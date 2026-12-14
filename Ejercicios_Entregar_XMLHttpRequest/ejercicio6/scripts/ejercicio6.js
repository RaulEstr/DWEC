// Referencias a la pagina
let boton = document.getElementById("boton");
let contenido = document.getElementById("contenedor");


boton.addEventListener("click", (event) => {
    // Creo la peticion xmlhttprequest
    const xhr = new XMLHttpRequest();

    // Envio la peticion get al servidor
    xhr.open('GET', 'archivo.txt');

    // Muestro en el div si la respuesta es correcta o no
    xhr.onload = ()=> {
        if(xhr.status == 404) {
            contenido.innerHTML = "Peticion fallida"
        }

        if(xhr.status == 200) {
            contenido.innerHTML = "Peticion exitosa"
        }
    };

    // Envio la peticion
    xhr.send();
})