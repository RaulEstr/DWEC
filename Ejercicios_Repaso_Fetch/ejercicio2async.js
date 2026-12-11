document.addEventListener("DOMContentLoaded", () => {
    const url = "http://localhost:3000/results";
    let divPersonajes = document.getElementById("personajes");
    let boton = document.getElementById("traducir");

    //Esta funcion va a hacer un fetch del .json y va a cargar la informacion en pantalla
    async function cargarPersonajes(){
        try{
            //Recuperamos todos los personajes
            const response = await fetch(url);
            if(!response.ok) throw new Error ("Error al cargar los personajes: "+response.status);
            console.log("Primer fetch");
            console.log(response)

            const personajes = await response.json();
            console.log("personajes");
            console.log(personajes);

            divPersonajes.innerHTML="";
                
            //Creo la estructura de datos para mostrar en el html
            personajes.forEach(personaje => {
                //Cada personaje va a ir en un div individual con toda su información
                const div = document.createElement('div');
                //Aprovecho la información del fichero json para añadir datos e ids a mis elementos
                div.innerHTML = `
                <img src="${personaje.image}" width="200">
                <p><b>Nombre: </b>${personaje.name}</p>
                <p>Estado: ${personaje.status}</p>
                <p>Especie: ${personaje.species}</p>
                <p>Género: ${personaje.gender}</p>
                `;
                //Añado el div del personaje al div principal
                divPersonajes.appendChild(div);
            })
        }catch(error){
            console.log(error);
        }
    }
    
    //Como trabajamos con async, tenemos que llamar a la funcion
    cargarPersonajes();

    //Funcion que se ejecuta en el evento click del boton
    async function traducir(){
        try{
            //Primero hago un GET al fichero json
            const response = await fetch(url);
            if(!response.ok) throw new Error ("Error al cargar los personajes: "+response.status);
            console.log("Primer fetch");
            console.log(response)

            const personajes = await response.json();
            console.log("personajes");
            console.log(personajes);

            //Voy personaje a personaje modificando las propiedades y haciendo un PATCH individual
            for(let i=0;i<personajes.length;i++){
                const genero = personajes[i].gender === "Male" ? "Masculino" :
                        personajes[i].gender === "Female" ? "Femenino" : 
                        personajes[i].gender;
                const estado = personajes[i].status === "Alive" ? "Vivo/a" :
                        personajes[i].status === "Dead" ? "Muerto/a" :
                        personajes[i].status === "unknown" ? "desconocido" :
                        personajes[i].status;
                
                //la URL del PATCH tiene que contener el id del personaje
                const urlPATCH=url+'/'+personajes[i].id;
                //Hago un PATCH para el personaje con las 2 propiedades modificadas
                const patchResponse = await fetch(urlPATCH, {
                                    method: "PATCH",
                                    headers: {
                                        "Content-Type": "application/json"
                                    },
                                    body: JSON.stringify({
                                        "gender": genero,
                                        "status": estado
                                    })
                });
                if(!patchResponse.ok) throw new Error ("PATCH erróneo"+patchResponse.status+" "+patchResponse.statusText);
                console.log("Respuesta PATCH");
                console.log(patchResponse)
        
                const data = await patchResponse.json();
                console.log("Modificado:");
                console.log(data);      
            }
        //Vuelvo a cargar la página con la información modificada
        // cargarPersonajes();

        }catch(error){
            console.log(error);
        }
    }
    boton.addEventListener("click",traducir);

});