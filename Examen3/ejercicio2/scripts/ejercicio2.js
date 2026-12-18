// Referencias a la pagina y valor de la URL de la API
let contenedor = document.getElementById("contenedor");
let boton = document.getElementById("boton");
let url = "http://localhost:3000/results/";

// Evento del boton, que selecciona un div aleatorio del DOM y llama a la funcion asincrona "seleccionar"
boton.addEventListener("click", () => {
    let divs = contenedor.children;
    if(divs.length != 0) {
        let aleatorio = Math.floor(Math.random() * divs.length);
        let elementosDiv = divs[aleatorio].children;
        let textoid = elementosDiv[2].textContent;
        let id = textoid.split(" ");
        seleccionar(id[1]);
    }
    else{
        alert("No hay elementos que seleccionar")
    }
})

// Funcion asincrona que actualiza la API para añadir un elemento de "seleccionado"
async function seleccionar(id) {
    try {
        let datos = {
            "seleccionado" : true
        }
        let respuesta = await fetch((url + id),{
            method: "PATCH",
            headers: {"Content-Type":"application/json"},
            body:JSON.stringify(datos)
        })
        if(respuesta.ok) {
            const respuesta2 = await fetch(url + id);
            const datos2 = await respuesta2.json();
            alert("Se ha seleccionado: " + datos2.name);
            cargarDatos();
        }
    }
    catch(error) {
        console.log("Error " + error);
    }
}

// Funcion asincrona que carga los datos de la API en la pagina
async function cargarDatos() {
    try {
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        contenedor.innerHTML = "";

        for(let personaje of datos) {
            let div = document.createElement("div");
            let id = document.createElement("p");
            let name = document.createElement("h2");
            let status = document.createElement("p");
            let species = document.createElement("p");
            let location = document.createElement("p");
            let image = document.createElement("img");

            id.textContent = "ID: " + personaje.id;
            name.textContent = personaje.name;
            status.textContent = "Estado: " + personaje.status;
            species.textContent = "Especie: " + personaje.species;
            location.textContent = "Localizacion: " + personaje.location;
            image.setAttribute("src", personaje.image);
            image.setAttribute("alt", personaje.name);

            div.appendChild(name);
            div.appendChild(image);
            div.appendChild(id);
            div.appendChild(status);
            div.appendChild(species);
            div.appendChild(location);

            if(personaje.seleccionado) {
                div.style.backgroundColor = "lightgreen";
            }

            contenedor.appendChild(div);
        };
    }
    catch(error) {
        console.log("Error " + error);
    }
}

cargarDatos();