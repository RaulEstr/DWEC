
function registrarUsuario(nombreUsuario) {
    // Primera promesa: Verificar si el usuario existe
    return new Promise((resolve, reject) => {
      console.log(`Verificando si el usuario "${nombreUsuario}" ya existe...`);
      setTimeout(() => {
        const usuarioExiste = false; // Simula que el usuario no existe
        if (usuarioExiste) {
          reject(new Error(`El usuario "${nombreUsuario}" ya está registrado.`));
        } else {
          resolve(nombreUsuario); // Continuar con el siguiente paso
        }
      }, 500); // Simula un retardo de 500 ms
    })
  }
  
// Uso de la función y manejo con .then
registrarUsuario("jose")
  .then(usuario => {
      //Devuelvo una nueva promesa que registra o no el usuario
      return new Promise((resolve,reject) => {
          console.log(`Registrando al usuario "${usuario}"...`);
          if(!usuario)
              reject("No se ha introducido ningún usuario")
          else {
              setTimeout(() => {
              console.log(`Enviando correo de bienvenida a "${usuario}"...`);
              resolve(`Usuario "${usuario}" registrado con éxito.`);
              }, 1000); // Retardo de 1 segundo para registrar
          }
        })
      })
  .then(mensajeFinal=>{
    console.log(mensajeFinal); // Mensaje final de éxito
  })
  .catch(error => {
    console.log('Error: '+error); // Manejo de errores
  });
