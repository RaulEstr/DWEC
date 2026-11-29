// Referencia al span de la pagina
let contador = document.getElementById("contador")

// Cojo lo guardado localstorage", si la cookie esta vacia es que es la primera vez asi que la dejo en 1
let cantidad = localStorage.getItem("visitas");

if(cantidad == "") {
    cantidad = 1;
}
else {
    cantidad++;
}

// Actualizo el span de la página
contador.textContent = cantidad;

// Actualizo localstorage
localStorage.setItem("visitas", cantidad);