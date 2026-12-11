document.addEventListener("DOMContentLoaded", () => {
  //Vamos a poner en marcha el servidor json-server apuntando a nuestro productos.json
  // URL del la informacion de los productos
  const url="http://localhost:3000/productos";
  // URL del la informacion del carrito
  const urlAniadir="http://localhost:3000/carrito";

  //El boton "Ver Carrito" abre una nueva ventana con el contenido del carro del cliente
  const botonCarrito = document.getElementById("carrito");
  botonCarrito.addEventListener("click", ()=>{
    window.open("carrito.html");
  })

  //PETICIÓN HTTP GET PARA MOSTRAR LOS PRODUCTOS EN LA PAGINA
  // Cargar productos desde el fichero JSON y mostrarlos
  fetch(url)
    .then(response => {
      console.log(response)
      if (!response.ok) {
        throw new Error('Error al cargar los productos');
      }
      return response.json()
    })
    .then(productos => {
      //Accedo al div de mi html
      console.log(productos)
      const productosDiv = document.getElementById('productos');
      /*
        Por cada producto añado:
        - Imagen
        - Nombre
        - Precio + €
        - Botón añadir. A cada botón aparte, añado un evento 'click'
      */
      productos.forEach(producto => {
        //Cada producto va a ir en un div individual con toda su información
        const div = document.createElement('div');
        div.classList.add('producto');
        //Aprovecho la información del fichero json para añadir datos e ids a mis elementos
        div.innerHTML = `
          <img src="${producto.foto}">
          <span>${producto.nombre} - ${producto.precio}€</span>
          <button id="${producto.id}">Añadir</button>
        `;
        //Añado el div del producto al div principal
        productosDiv.appendChild(div);

        //Cada botón de producto le añado un evento
        //Sigo en el bucle con información de un único producto, me aprovecho y la uso
        const botonAniadir=document.getElementById(producto.id);
        botonAniadir.addEventListener("click",(ev)=>{
          ev.preventDefault();
          //Accedo al botón
          let bot = ev.target;
          //Deshabilito el botón
          bot.disabled = true;
          //Le cambio el texto
          bot.textContent="Añadido";

          //Aquí añado el producto al carrito. Será una petición POST
          aniadirProducto(producto);
        });
      });
    })
    .catch(error => console.error('Error al cargar los productos:', error));

  function aniadirProducto(producto){
    //Esta función es llamada al añadir un producto al carrito
    //Realiza una petición POST a nuestro carrito donde añade el producto recibido
    console.log("----------------------");
    console.log("Dentro de funcion Aniadir producto");
    console.log(producto);
    console.log("----------------------");

    //Tengo información de id, nombre, precio y foto
    //Añado otra propiedad cantidad = 1;
    producto.cantidad = 1;

    //Petición POST 
    //La url es diferente a la anterior porque vamos a acceder al carrito
    fetch(urlAniadir,{
      method:'POST',
      headers:{
          'Content-Type': 'application/json'
      },
      body: JSON.stringify(producto)
    })
    .then(respuesta => {
      console.log("----------------------");
        console.log("Respuesta primer then de la petición");
        console.log(respuesta);
        console.log("----------------------");
        if(!respuesta.ok){
            throw new Error("Ha habido un error");
        }else{
            return respuesta.json();
        }
    })
    // .then(respuesta=>respuesta.json())
    .then(datos => {
        console.log("----------------------");
        console.log("Respuesta segundo then de la petición");
        console.log(datos);
        console.log("----------------------");
    })
    .catch(error=>{
      console.log("----------------------");
      console.log("Mensaje de error");
      console.log("----------------------");
        console.log(error);
    })

  }
});