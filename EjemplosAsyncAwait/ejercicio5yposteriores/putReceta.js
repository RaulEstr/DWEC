const url="http://localhost:3050/recetas/3";

const datos={
            "nombre":"XXXX",
            "tipo":"XXX",
            "ingredientes":[
                "XXX",
                "ColaCao",
                "Leche"
            ],
            "dificultad":"alta"
        }

fetch(url,{
    method: "PUT",
    headers: {"Content-Type":"application/json"},
    body:JSON.stringify(datos)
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