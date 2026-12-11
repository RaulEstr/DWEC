

const url = "http://localhost:3000/results";

//Recuperamos todos los personajes
fetch(url)
    .then(response => {
        console.log("Primer fetch");
        console.log(response)
        return response.json()
    })
    .then(personajes=>{
        console.log("personajes");
        console.log(personajes);
        const longitud = personajes.length;
        console.log("longitud")
        console.log(longitud)
        const eliminar = Math.ceil(longitud*Math.random());

        const urlDelete = url+'/'+eliminar;
        console.log(urlDelete);
        return(fetch(urlDelete, { method: 'DELETE' })
            .then(response => response.json())
            .then(data=>{
                console.log("Eliminado:");
                console.log(data);
            })
        );
    })
    .catch(error=>{
        console.log(error);
    })