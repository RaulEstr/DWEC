let idReceta=4
const url="http://localhost:3050/recetas/"+idReceta;

let recetaCambiar;

fetch(url)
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
        recetaCambiar=datos;
        peticionPut();
        // idRecetaNueva=parseInt(datos[datos.length-1])+1;
    })
    .catch(error=>console.error(error));


function peticionPut(){
    recetaCambiar.dificultad="XXX";
    console.log("================================================");
    fetch(url,{
        method: "PUT",
        headers: {"Content-Type":"application/json"},
        body:JSON.stringify(recetaCambiar)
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
        }