// Cojo las referencias de la pagina
let boton = document.getElementById("boton");
let tarea = document.getElementById("tarea");
let lista = document.getElementById("lista");

// Cojo las tareas de localstorage y si no existe creo el array
// Esta hecho con JSON porque si no me guardaba mal el array
let tareas = JSON.parse(localStorage.getItem("tareas"));
if(tareas == null) {
    tareas = [];
}

// Funcion que guarda la lista en localstorage
function guardar() {
    console.log(tareas);
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

// Evento del botond de añadir, creo un array con dos valores, el estado de la tarea y el texto y genera la lista
boton.addEventListener("click", (event) => {
    event.preventDefault();
    let texto = tarea.value;
    let datosTarea = [0, texto];
    tareas.push(datosTarea);
    crearLista();
});

// Funcion que crea la lista
function crearLista() {
    // Vacio la lista y la vuelvo a rellenar con las tareas
    lista.innerHTML = "";
    tareas.forEach((tarea, pos) => {
        // Por cada tarea creo un elemento li con el texto
        let li = document.createElement("li");
        li.textContent = tarea[1];

        // Creo un checkbox para alternar el estado
        let check = document.createElement("input");
        check.setAttribute("type", "checkbox");
        if(tarea[0] == 1) {
            check.setAttribute("checked", "true");
        }

        // Creo el boton para eliminar el elemento
        let bot = document.createElement("button");
        bot.setAttribute("type", "button");
        bot.textContent = "Borrar";

        // Añado los elementos a la lista
        li.appendChild(check);
        li.appendChild(bot);
        lista.appendChild(li);

        // Evento del checkbox, actualiza el estado de la tarea
        check.addEventListener("change", (event) => {
            if(tarea[0] == 1) {
                tarea[0] = 0;
            }
            else {
                tarea[0] = 1;
            }

            // Vuelve crear la lista
            crearLista();
        })

        // Evento del boton, borra la tarea
        bot.addEventListener("click", (event) => {
            event.preventDefault();
            tareas.splice(pos, 1);
            
            // Vuelve a crear la lista
            crearLista();
        });

        
    });

    // Guarda las tareas en localstorage
    guardar();
}

crearLista();