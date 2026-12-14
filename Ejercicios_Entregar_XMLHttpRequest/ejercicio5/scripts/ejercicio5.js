// Referencias a la pagina
let nombre = document.getElementById("nombre");
let email = document.getElementById("email");
let boton = document.getElementById("boton");
let contenido = document.getElementById("contenedor");


boton.addEventListener("click", (event) => {
    event.preventDefault();

    // Creo la peticion xmlhttprequest
    const xhr = new XMLHttpRequest();

    // Envio la peticion post al servidor
    xhr.open('POST', 'https://jsonplaceholder.typicode.com/posts');

    // Cuando llegala peticion y es correcta muestro la respuesta en el div
    xhr.onload = ()=> {
        if (xhr.status === 201) {
            contenido.innerHTML = xhr.responseText;
        }
    };

    // Creo una variable que va a ser el body de la peticion post
    const data = JSON.stringify({ 
        "nombre": nombre.value,
        "email": email.value,
    });

    // Envio la peticion con el body
    xhr.send(data);
})