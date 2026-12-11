document.addEventListener("DOMContentLoaded", () => {
  const url="http://localhost:3000/carrito";

  //PETICIÓN HTTP GET PARA MOSTRAR LOS PRODUCTOS EN LA PAGINA
  // Cargar productos desde el fichero JSON y mostrarlos
  fetch(url)
  .then(response => {
    if (!response.ok) {
      throw new Error('Error al cargar los productos');
    }
    return response.json()
  })
  .then(productos => {
    //Accedo al div de mi html
    const carritoDiv = document.getElementById('carrito');
    console.log(productos);
    if (productos.length > 0) {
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
        div.setAttribute('id','div'+producto.id);
        div.classList.add('producto');
        //Aprovecho la información del fichero json para añadir datos e ids a mis elementos
        div.innerHTML = `
          <img src="${producto.foto}">
          <span>${producto.nombre} - ${producto.precio}€</span>
          <button id="${producto.id}-">-</button>
          <span id="cant${producto.id}">Cantidad:${producto.cantidad}</span>
          <button id="${producto.id}+">+</button>
          <button id="${producto.id}x">x</button>
        `;
        //Añado el div del producto al div principal
        carritoDiv.appendChild(div);

        
        //A cada botón de producto le añado un evento
        //Sigo en el bucle con información de un único producto, me aprovecho y la uso
        //evento de botón menos
        const botonMenos=document.getElementById(producto.id+"-");
        botonMenos.addEventListener("click",(ev)=>{
          //Aquí voy a restar 1 a la cantidad. Será una petición PATCH o una petición DELETE
          menos(producto);
        });
        //evento de botón más
        const botonMas=document.getElementById(producto.id+"+");
        botonMas.addEventListener("click",(ev)=>{
          //Aquí voy a restar 1 a la cantidad. Será una petición PATCH 
          mas(producto);
        });
        //evento de botón de eliminar
        const botonEliminar=document.getElementById(producto.id+"x");
        botonEliminar.addEventListener("click",(ev)=>{
          //Aquí voy a restar 1 a la cantidad. Será una petición DELETE
          eliminar(producto);
        });
      });
    }else{
      carritoDiv.innerHTML = '<p>El carrito está vacío.</p>';
    }

  })
  .catch(error => console.error('Error al cargar los productos:', error));


  function menos(producto){
    console.log("menos");
    console.log(producto);
    if(producto.cantidad==1){
      eliminar(producto);
    }else{
      const cantidad = {"cantidad": producto.cantidad-1};

      const urlPATCH=url+'/'+producto.id;
      fetch(urlPATCH,{
        method:'PATCH',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(cantidad)
      })
      .then(response =>  {
        if (!response.ok) {
          throw new Error('Error al cargar los productos');
        }
        return response.json()
        })
      .then(data => {
        actualizarDiv(data);
        console.log('Carrito actualizado:', data)
      })
      .catch(error => console.error('Error:', error));
    }
  }
  function mas(producto){
    console.log("más");
    console.log(producto);
    console.log(producto.cantidad);
    const cantAct=producto.cantidad + 1;
    console.log(cantAct+"nueva cantidad")
    const cantidad = {"cantidad": cantAct};

    const urlPATCH=url+'/'+producto.id;
    fetch(urlPATCH,{
      method:'PATCH',
      headers:{
          'Content-Type': 'application/json'
      },
      body: JSON.stringify(cantidad)
    })
    .then(response =>  {
      if (!response.ok) {
        throw new Error('Error al cargar los productos');
      }
      return response.json()
    })
    .then(data => {
      actualizarDiv(data);
      console.log('Carrito actualizado:', data)
    })
    .catch(error => console.error('Error:', error));

  }
  function eliminar(producto){
    console.log("eliminar");
    console.log(producto);

    const urlDELETE=url+'/'+producto.id;
    fetch(urlDELETE,{
      method:'DELETE'
    })
    .then(response =>  {
      if (!response.ok) {
        throw new Error('Error al cargar los productos');
      }
      return response.json()
    })
    .then(data => {
      eliminarDiv(data.id)
      console.log('Producto eliminado:', data)
    })
    .catch(error => console.error('Error:', error));
  }

  function eliminarDiv(idproducto){
    const divContenedor=document.getElementById("carrito");
    const divProducto=document.getElementById("div"+idproducto);
    divContenedor.removeChild(divProducto);
  }
  function actualizarDiv(producto){
    //buscamos el div que contiene el producto
    const spanCantidad=document.getElementById("cant"+producto.id);
    spanCantidad.innerHTML="Cantidad: "+producto.cantidad;
  }
});