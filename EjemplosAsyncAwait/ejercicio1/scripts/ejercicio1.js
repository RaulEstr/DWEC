let contenedor = document.getElementById("contenedor");

async function peticion() {
    try {
        const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
        const datos = await respuesta.json();
        const pokemon = datos.results;
        let ul = document.createElement("ul");
        contenedor.appendChild(ul);

        pokemon.forEach(poke => {
            let li = document.createElement("li");
            li.textContent = poke.name;
            ul.appendChild(li);
        });

    }
    catch(error) {
        console.log("Error " + error);
    }
}

peticion();