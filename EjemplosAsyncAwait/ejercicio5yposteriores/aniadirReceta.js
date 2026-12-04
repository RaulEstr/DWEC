const url="http://localhost:1234/recetas";

const objeto={
            "nombre":"ColaCao",
            "tipo":"Espanola",
            "ingredientes":[
                "ColaCao",
                "Leche"
            ],
            "dificultad":"baja"
        }


async function peticion() {
    try {    
        const respuesta = await fetch(
                                url,
                                {
                                    method: "POST",
                                    headers: {"Content-Type":"application/json"},
                                    body:JSON.stringify(objeto)
                                }
        );
        if(!respuesta.ok){
            throw new Error(`Error ${respuesta.status}: ${respuesta.statusText}`);
        }
        const datos = await respuesta.json();

        console.info(datos)
    }
    catch(error) {
        console.error("Error: " + error);
    }
}

peticion();

// fetch(url,{
//     method: "POST",
//     headers: {"Content-Type":"application/json"},
//     body:JSON.stringify(datos)
// })
//     .then(respuesta=>{
//         //Compruebo si la respuesta es correcta
//         if(!respuesta.ok){
//             throw new Error(`Error ${respuesta.status}: ${respuesta.statusText}`);
//         }
//         //Si llega hasta aquí la respuesta del servidor es correcta
//         //parseo la respuesta json
//         return respuesta.json();
//     })
//     .then(datos=>{
//         console.log(datos);
//     })
//     .catch(error=>console.error(error))