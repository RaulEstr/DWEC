// Referencias a los elementos de la pagina
let boton = document.getElementById("boton");
let lista = document.getElementById("lista");

// Evento del boton
boton.addEventListener("click", (event) => {
    event.preventDefault();
    // Vacio la lista
    lista.innerHTML = "";
    
    // Creo la peticion y añado el paso 0 a la lista 
    const xhr = new XMLHttpRequest();
    let li = document.createElement("li");
    li.textContent = "Paso " + xhr.readyState + ", estado "+ xhr.status + ", " + xhr.responseText;
    lista.appendChild(li);

    // Hago la peticion y añado el paso 1 a la lista
    xhr.open('GET', 'archivo.txt');
    li = document.createElement("li");
    li.textContent = "Paso " + xhr.readyState + ", estado "+ xhr.status + ", " + xhr.responseText;
    lista.appendChild(li);

    // Cada vez que cambia la peticion de estado la añado a la lista
    xhr.onreadystatechange = function () {
        let li = document.createElement("li");
        li.textContent = "Paso " + xhr.readyState + ", estado "+ xhr.status + ", " + xhr.responseText;
        lista.appendChild(li);
    };

    // Envio la peticion
    xhr.send();
})

