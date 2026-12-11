

const url = "http://localhost:3000/results";

async function verPersonajes(){
    try{
        //Recuperamos todos los personajes
        const response = await fetch(url);
        if(!response.ok) throw new Error ("GET erróneo");
        console.log("Primer fetch");
        console.log(response)

        const personajes = await response.json();
        console.log("personajes");
        console.log(personajes);
        const longitud = personajes.length;
        console.log("longitud")
        console.log(longitud)
        const eliminar = Math.ceil(longitud*Math.random());

        const urlDelete = url+'/'+eliminar;
        console.log(urlDelete);

        const respuDelete = await fetch(urlDelete, { method: 'DELETE' });
        if(!respuDelete.ok) throw new Error ("DELETE erróneo"+respuDelete.status+" "+respuDelete.statusText);
        console.log("Respuesta DELETE");
        console.log(respuDelete)

        const data = await respuDelete.json();
        console.log("Eliminado:");
        console.log(data);

    }catch(error){
        console.log(error);
    }
}

verPersonajes();