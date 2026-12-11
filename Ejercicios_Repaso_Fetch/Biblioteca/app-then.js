// Configuración
const API_URL = 'http://localhost:3000/libros';

// Estado en memoria
let todosLosLibros = [];
let prestamos = [];

// Referencias al DOM
const tbodyLibros = document.getElementById('tbody-libros');
const listaPrestamos = document.getElementById('lista-prestamos');
const totalPrestamosSpan = document.getElementById('total-prestamos');
const mensajeDiv = document.getElementById('mensaje');
const buscadorInput = document.getElementById('buscador');
const categoriaSelect = document.getElementById('categoria');
const btnFiltros = document.getElementById('btn-aplicar-filtros');
const btnVaciar = document.getElementById('btn-vaciar');
const btnConfirmar = document.getElementById('btn-confirmar');

// Funciones principales

function cargarLibros() {
  mensajeDiv.textContent = 'Cargando libros...';
  fetch(API_URL)
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Error HTTP: ' + response.status);
      }
      return response.json();
    })
    .then(function (datos) {
      todosLosLibros = datos;
      pintarLibros(todosLosLibros);
      mensajeDiv.textContent = '';
    })
    .catch(function (error) {
      console.error('Error al cargar libros:', error);
      mensajeDiv.textContent = 'No se pudieron cargar los libros. Inténtalo más tarde.';
    });
}

function pintarLibros(lista) {
  tbodyLibros.innerHTML = '';

  if (!Array.isArray(lista) || lista.length === 0) {
    const fila = document.createElement('tr');
    const celda = document.createElement('td');
    celda.colSpan = 6;
    celda.textContent = 'No hay libros que cumplan los filtros.';
    fila.appendChild(celda);
    tbodyLibros.appendChild(fila);
    return;
  }

  lista.forEach(function (libro) {
    const tr = document.createElement('tr');

    const tdTitulo = document.createElement('td');
    tdTitulo.textContent = libro.titulo;

    const tdAutor = document.createElement('td');
    tdAutor.textContent = libro.autor;

    const tdCategoria = document.createElement('td');
    tdCategoria.textContent = libro.categoria;

    const tdPaginas = document.createElement('td');
    tdPaginas.textContent = libro.paginas;

    const tdDisponible = document.createElement('td');
    tdDisponible.textContent = libro.disponible ? 'Sí' : 'No';
    if (!libro.disponible) {
      tdDisponible.classList.add('no-disponible');
    }

    const tdAcciones = document.createElement('td');
    const btnAñadir = document.createElement('button');
    btnAñadir.textContent = 'Añadir a préstamos';
    btnAñadir.classList.add('btn');
    btnAñadir.disabled = !libro.disponible; // Deshabilita si no disponible
    btnAñadir.addEventListener('click', function () {
      añadirAPrestamos(libro);
    });
    tdAcciones.appendChild(btnAñadir);

    tr.appendChild(tdTitulo);
    tr.appendChild(tdAutor);
    tr.appendChild(tdCategoria);
    tr.appendChild(tdPaginas);
    tr.appendChild(tdDisponible);
    tr.appendChild(tdAcciones);

    tbodyLibros.appendChild(tr);
  });
}

function aplicarFiltros() {
  const texto = buscadorInput.value.toLowerCase().trim();
  const categoria = categoriaSelect.value;

  const filtrados = todosLosLibros.filter(function (libro) {
    const coincideTexto =
      libro.titulo.toLowerCase().includes(texto) ||
      libro.autor.toLowerCase().includes(texto);

    const coincideCategoria =
      categoria === 'todas' || libro.categoria === categoria;

    return coincideTexto && coincideCategoria;
  });

  pintarLibros(filtrados);
}

function añadirAPrestamos(libro) {
  mensajeDiv.textContent = '';

  if (!libro.disponible) {
    mensajeDiv.textContent = 'No se pueden añadir libros no disponibles.';
    return;
  }

  const yaExiste = prestamos.some(function (item) {
    return item.id === libro.id;
  });

  if (yaExiste) {
    mensajeDiv.textContent = 'Ese libro ya está en los préstamos.';
    return;
  }

  // PATCH al servidor para marcar como no disponible
  const urlLibro = `${API_URL}/${libro.id}`;
  fetch(urlLibro, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ disponible: false }),
  })
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Error al actualizar disponibilidad: ' + response.status);
      }
      return response.json();
    })
    .then(function () {
      // Actualizar localmente y añadir al carrito
      libro.disponible = false;
      prestamos.push(libro);
      pintarPrestamos();
      pintarLibros(todosLosLibros);
      mensajeDiv.textContent = `¡${libro.titulo} añadido a préstamos!`;
    })
    .catch(function (error) {
      console.error('Error:', error);
      mensajeDiv.textContent = 'Error al añadir el libro. Inténtalo de nuevo.';
    });
}

function pintarPrestamos() {
  listaPrestamos.innerHTML = '';
  prestamos.forEach(function (libro) {
    const li = document.createElement('li');
    li.textContent = libro.titulo + ' (' + libro.autor + ')';
    listaPrestamos.appendChild(li);
  });

  totalPrestamosSpan.textContent = prestamos.length;
}

function vaciarPrestamos() {
  prestamos = [];
  pintarPrestamos();
  mensajeDiv.textContent = '';
}

function confirmarPrestamos() {
  if (prestamos.length === 0) {
    mensajeDiv.textContent = 'No hay préstamos para confirmar.';
    return;
  }
  const URLprestamos="http://localhost:3000/prestamos"
  fetch(URLprestamos, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(prestamos),
  })
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Error al confirmar préstamos: ' + response.status);
      }
      return response.json();
    })
    .then(function () {
      mensajeDiv.textContent = `¡${prestamos.length} préstamo(s) confirmado(s)!`;
      prestamos = [];
      pintarPrestamos();
      cargarLibros(); // Recarga para refrescar disponibilidad
    })
    .catch(function (error) {
      console.error('Error:', error);
      mensajeDiv.textContent = 'Error al confirmar préstamos. Inténtalo de nuevo.';
    });
}

// Eventos
btnFiltros.addEventListener('click', aplicarFiltros);
btnVaciar.addEventListener('click', vaciarPrestamos);
btnConfirmar.addEventListener('click', confirmarPrestamos);

//llamo a la función para mostrarlo
cargarLibros();