let contenedor = document.getElementById("contenedor");

async function peticion() {
    try {
        const respuesta = await fetch("https://rickandmortyapi.com/api/character");
        const datos = await respuesta.json();
        const personajes = datos.results;
        let ul = document.createElement("ul");
        contenedor.appendChild(ul);

        personajes.forEach(personaje => {
            let li = document.createElement("li");
            li.textContent = personaje.name;
            ul.appendChild(li);
        });
    }
    catch(error) {
        console.log("Error " + error);
    }
}

peticion();