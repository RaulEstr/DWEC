import {setCookie, getCookie} from "../../cookies.js";

// Referencia al span de la pagina
let contador = document.getElementById("contador")

// Cojo lo guardado en la cookie "visitas", si la cookie esta vacia es que es la primera vez asi que la dejo en 1
let cantidad = getCookie("visitas");
if(cantidad == "") {
    cantidad = 1;
}
else {
    cantidad++;
}

// Actualizo el span de la página
contador.textContent = cantidad;

// Actualizo la cookie
setCookie("visitas", cantidad, 7);