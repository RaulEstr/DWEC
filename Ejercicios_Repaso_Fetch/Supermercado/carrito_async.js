document.addEventListener("DOMContentLoaded", () => {
    const url = "http://localhost:3000/carrito";
  
    const vaciar = document.getElementById("vaciar");
    const total = document.getElementById("total");
    
    // Función para cargar el carrito desde el servidor
    async function cargarCarrito() {
      try {
        let totalCarrito = 0;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Error al cargar el carrito");
        const productos = await response.json();
  
      //Accedo al div de mi html
        const carritoDiv = document.getElementById('carrito');
        carritoDiv.innerHTML="";
        if (productos.length > 0) {
          vaciar.setAttribute("class","visible");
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
            div.setAttribute('id', 'div' + producto.id);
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
            //Son funcionas async. No podemos añadirlas tal cual al evento, si no que hay que 
            //añadirlas con la función flecha ()=>
            document.getElementById(producto.id + "-").addEventListener("click", () => menos(producto.id));
            document.getElementById(producto.id + "+").addEventListener("click", () => mas(producto.id));
            document.getElementById(producto.id + "x").addEventListener("click", () => eliminar(producto.id));


            totalCarrito+=producto.cantidad*producto.precio;
          });
        } else {
          vaciar.setAttribute("class","oculto");
          carritoDiv.innerHTML = '<p>El carrito está vacío.</p>';
        }

        total.innerHTML=totalCarrito.toFixed(2);
      } catch (error) {
        console.error('Error al cargar el carrito:', error);
      }
    }
  
    // Función para reducir la cantidad de un producto
    async function menos(idproducto) {
        try{
            const response = await fetch(url+'/'+idproducto);
            if (!response.ok) throw new Error("Error al buscar el producto");
            const producto = await response.json();
            if (producto.cantidad === 1) {
                await eliminar(idproducto);
            } else {
                const cantidad = { "cantidad": producto.cantidad - 1 };
                const urlPATCH = url+'/'+producto.id;;
        
                const response = await fetch(urlPATCH, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(cantidad)
                });
                if (!response.ok) throw new Error("Error al buscar el producto");
                const data = await response.json();
                // actualizarDiv(data);
                cargarCarrito();
                }
             } catch (error) {
            console.error('Error al restar cantidad:', error);
            }
    }
  
    // Función para aumentar la cantidad de un producto
    async function mas(idproducto) {
      try {
        let response = await fetch(url+'/'+idproducto);
        if (!response.ok) throw new Error("Error al buscar el producto");
        const producto = await response.json();
        console.log(producto);
        const cantidad = { "cantidad": producto.cantidad + 1 };
        const urlPATCH = url+'/'+producto.id;;
  
        response = await fetch(urlPATCH, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(cantidad)
        });
        if (!response.ok) throw new Error("Error al buscar el producto");
        const data = await response.json();
        cargarCarrito();
        // actualizarDiv(data);
      } catch (error) {
        console.error('Error al incrementar cantidad:', error);
      }
    }
  
    // Función para eliminar un producto del carrito
    async function eliminar(idproducto) {
      try {
        const urlDELETE = url+'/'+idproducto;
        console.log(urlDELETE)
        const response = await fetch(urlDELETE, { method: 'DELETE' });
        console.log(response);
  
        if (!response.ok) throw new Error("Error al eliminar producto");
        cargarCarrito();
        // eliminarDiv(idproducto);
      } catch (error) {
        console.error('Error al eliminar producto:', error);
      }
    }
  
    // Función para eliminar el div del producto en la página
    function eliminarDiv(idproducto) {
      const divContenedor = document.getElementById("carrito");
      const divProducto = document.getElementById("div" + idproducto);
      divContenedor.removeChild(divProducto);
    }
  
    // Función para actualizar la cantidad de un producto en el carrito
    function actualizarDiv(producto) {
      const spanCantidad = document.getElementById("cant" + producto.id);
      spanCantidad.innerHTML = "Cantidad: " + producto.cantidad;
    }

    vaciar.addEventListener('click', ()=>vaciarCarrito());

    async function vaciarCarrito() {
      try{
        //Hago un fetch GET del carrito
        let response = await fetch(url);
        if (!response.ok) throw new Error("Error al cargar el carrito");
        const productos = await response.json();

        //por cada producto hago un fetch DELETE
        for(let i=0; i<productos.length; i++){
          let urlDELETE = url+'/'+productos[i].id;
          console.log(urlDELETE)
          response = await fetch(urlDELETE, { method: 'DELETE' });
          console.log(response);
    
          if (!response.ok) throw new Error("Error al eliminar producto");
        }
        cargarCarrito();

      } catch (error) {
        console.error('Error al eliminar producto:', error);
      }
    }
  
    // Cargar el carrito al iniciar la página
    cargarCarrito();
  });