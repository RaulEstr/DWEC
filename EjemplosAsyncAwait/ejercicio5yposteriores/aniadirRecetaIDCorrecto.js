const url="http://localhost:3050/recetas";
//variable para guardar el ID de la nueva receta
let idRecetaNueva;

//PRIMERO hago un GET para saber cuantos datos hay en la base de datos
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
        idRecetaNueva=datos.length+1;
        console.log("NUEVO ID: "+idRecetaNueva)
        peticionPost();
        // idRecetaNueva=parseInt(datos[datos.length-1])+1;
    })
    .catch(error=>console.error(error));

//Se llama a esta funcion cuando la respuesta del get (UNA PROMESA ASINCRONA) se gestiona
//No se puede poner directamente el fetch post en el flujo hasta tener una respuesta del get
//Por lo que creamos una funcion y se llama desde el .then del GET
function peticionPost(){
    //POST
    const datos={
            "id":idRecetaNueva,
            "nombre":"Pollo guisado",
            "tipo":"Generica",
            "ingredientes":[
                "Pollo",
                "Ajo",
                "Cebolla",
                "Patatas",
                "Caldo",
                "Sal",
                "Aceite",
                "Cayena"
            ],
            "dificultad":"media"
        }
    console.log("==========================================");
    fetch(url,{
        method: "POST",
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
}