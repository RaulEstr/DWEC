// Referencias a la pagina
let boton = document.getElementById("boton");
let contenido = document.getElementById("contenedor");

boton.addEventListener("click", (event) => {
    // Creo la peticion xmlhttprequest
    const xhr = new XMLHttpRequest();

    // Envio la peticion get al servidor con usuarios
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/users');

    // Creo en el div una tabla con el resultado de la peticion
    xhr.onload = ()=> {
        if(xhr.status == 200) {
            datos = JSON.parse(xhr.responseText);

            let table = document.createElement("table");

            let tr = document.createElement("tr");
            let titulo1 = document.createElement("th");
            let titulo2 = document.createElement("th");
            let titulo3 = document.createElement("th");
            let titulo4 = document.createElement("th");

            titulo1.textContent = "NAME";
            titulo2.textContent = "USERNAME";
            titulo3.textContent = "EMAIL";
            titulo4.textContent = "ADDRESS";

            tr.appendChild(titulo1);
            tr.appendChild(titulo2);
            tr.appendChild(titulo3);
            tr.appendChild(titulo4);

            table.appendChild(tr);
            datos.forEach(usuario => {
                let tr = document.createElement("tr");
                let name = document.createElement("td");
                let username = document.createElement("td");
                let email = document.createElement("td");
                let address = document.createElement("td");

                name.textContent = usuario.name;
                username.textContent = usuario.username;
                email.textContent = usuario.email;
                address.textContent = usuario.address.street + ", " + usuario.address.suite;

                tr.appendChild(name);
                tr.appendChild(username);
                tr.appendChild(email);
                tr.appendChild(address);

                table.appendChild(tr);
            });

            contenido.appendChild(table);
        }
    };

    // Si hay algun error, muestro un mensaje
    xhr.onerror = function() {
        contenido.innerHTML = "Ha ocurrido un error"
    }

    // Envio la peticion
    xhr.send();
})