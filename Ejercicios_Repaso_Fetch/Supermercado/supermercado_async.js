document.addEventListener("DOMContentLoaded", () => {
    const url = "http://localhost:3000/productos";
    const urlAniadir = "http://localhost:3000/carrito";
  
    const botonCarrito = document.getElementById("carrito");
    botonCarrito.addEventListener("click", () => {
      window.open("carrito.html");
    });
  
    // Cargar productos desde el fichero JSON y mostrarlos
    async function cargarProductos() {
      try {
        const response = await fetch(url);
        if(!response.ok) throw new Error("Error al hacer la peticion GET");
        const productos = await response.json();
  
        const productosDiv = document.getElementById('productos');
        productos.forEach(producto => {
          const div = document.createElement('div');
          div.classList.add('producto');
          div.innerHTML = `
            <img src="${producto.foto}">
            <span>${producto.nombre} - ${producto.precio}€</span>
            <button id="${producto.id}">Añadir</button>
          `;
          productosDiv.appendChild(div);
  
          const botonAniadir = document.getElementById(producto.id);
          botonAniadir.addEventListener("click", () =>  {
            let bot = ev.target;
            bot.disabled = true;
            bot.textContent = "Añadido";
            aniadirProducto(producto);
          });
        });
      } catch (error) {
        console.error('Error al cargar los productos:', error);
      }
    }
  
    async function aniadirProducto(producto) {
      try {
        producto.cantidad = 1;
  
        const response = await fetch(urlAniadir, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(producto)
        });
  
        if (!response.ok) throw new Error("Ha habido un error");
        const datos = await response.json();
        console.log("Producto añadido:", datos);
      } catch (error) {
        console.error('Error al añadir el producto:', error);
      }
    }
  
    cargarProductos();
  });