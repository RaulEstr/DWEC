let idReceta=7
const url="http://localhost:3050/recetas/"+idReceta;


function peticionPut(){
    //Podemos crear un objeto con clave/valor o con objeto.clave
    let recetaCambiar={
        "ingredientes": [
            "Soja"
        ]
    };
    recetaCambiar.dificultad="XXX";
    ///////////////////////////////
    console.log("================================================");
    //Mandamos el objeto "incompleto" por PATCH
    fetch(url,{
        method: "PATCH",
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
//Llamamos a la peticion porque si no no se ejecuta
peticionPut();