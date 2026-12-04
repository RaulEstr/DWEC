let idReceta=7
const url="http://localhost:3050/recetas/"+idReceta;



//ELiminamos el elemento en ese ID
fetch(url,{
    method: "DELETE"
})
    .then(respuesta=>{
        //Compruebo si la respuesta es correcta
        if(!respuesta.ok){
            throw new Error(`Error ${respuesta.status}: ${respuesta.statusText}`);
        }
        //Si llega hasta aquí la respuesta del servidor es correcta
        //parseo la respuesta json
        return respuesta.json();
    })
    .then(datos=>{
        console.log(datos);
    })
    .catch(error=>console.error(error))
