// Datos de la API
let url = "http://localhost:3000/results/";
let idPokemonABorrar = 7;

// Funcion asincrona que recibe los datos y lista cuantas entradas hay, el primer y ultimo elemento
async function listar() {
    try {
        const respuesta = await fetch(url);
        const datos = await respuesta.json();
        console.log("Hay " + datos.length + " elementos en la lista");
        console.log("El primer elemento es: ");
        console.log(datos[0]);
        console.log("El último elemento es: ");
        console.log(datos[datos.length - 1]);
    }
    catch(error) {
        console.log("Error " + error);
    }
}

// Funcion que elimina un elemento en base a un ID
async function eliminarElemento() {
    try {
        const aEliminar = await fetch((url + idPokemonABorrar));
        const jsonAEliminar = await aEliminar.json();

        const respuesta = await fetch((url + idPokemonABorrar),{method: "DELETE"})

        if(respuesta.ok) {
            console.log("Se ha eliminado correctamente el siguiente Pokemon:")
            console.log(jsonAEliminar);
        }
        else {
            console.log("No se ha podido borrar el id " + idPokemonABorrar);
        }
    }
    catch(error) {
        console.log("Error " + error);
    }
}

// Llamadas a las funciones (con await por delante para que salgan ordenadas)
await eliminarElemento();
await listar();

