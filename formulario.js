// script.js

// --- Paso 1: Encontrar los elementos clave en nuestro HTML (los "documentos" y los "avisos") ---
const registroForm = document.getElementById('registroForm'); // Todo el formulario
const nombreInput = document.getElementById('nombre');       // Campo de nombre
const emailInput = document.getElementById('email');         // Campo de correo
const passwordInput = document.getElementById('password');   // Campo de contraseña

const errorNombre = document.getElementById('errorNombre');   // Espacio para error del nombre
const errorEmail = document.getElementById('errorEmail');     // Espacio para error del correo
const errorPassword = document.getElementById('errorPassword'); // Espacio para error de la contraseña

const mensajeExito = document.getElementById('mensajeExito'); // Mensaje de éxito

// --- Paso 2: Crear una función para "limpiar" los mensajes de error ---
// Como un borrador, para quitar los avisos viejos.
function limpiarErrores() {
    errorNombre.textContent = '';    // Borrar texto del error de nombre
    errorEmail.textContent = '';     // Borrar texto del error de email
    errorPassword.textContent = '';  // Borrar texto del error de password
    mensajeExito.style.display = 'none'; // Ocultar el mensaje de éxito
}

// --- Paso 3: La función principal de nuestro "Inspector de Datos" (validarFormulario) ---
// Esta función revisa cada "documento" del formulario.
function validarFormulario(event) {
    event.preventDefault(); // ¡MUY IMPORTANTE! Detener el envío normal del formulario.
                            // Si no hacemos esto, el navegador lo enviará antes de que JS termine.

    limpiarErrores(); // Antes de revisar, borramos cualquier error anterior.

    let esValido = true; // Una "bandera" que nos dice si todo está bien hasta ahora.
                         // Empieza en 'true' (todo bien), y se pone en 'false' si algo falla.

    // --- REGLA 1: Campo de Nombre - No debe estar vacío ---
    if (nombreInput.value.trim() === '') { // .value obtiene el texto. .trim() quita espacios extra.
        errorNombre.textContent = 'El nombre no puede estar vacío.'; // Mostramos el error
        esValido = false; // ¡Algo falló! La bandera ahora es falsa.
    }

    // --- REGLA 2: Campo de Correo - No vacío y con formato de correo ---
    const emailValor = emailInput.value.trim();
    // Una expresión regular (regex) para verificar si parece un correo. Es como un patrón.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    
    if (emailValor === '') {
        errorEmail.textContent = 'El correo electrónico no puede estar vacío.';
        esValido = false;
    } else if (!emailRegex.test(emailValor)) { // .test() revisa si el valor cumple el patrón
        errorEmail.textContent = 'Por favor, introduce un correo válido (ej: usuario@dominio.com).';
        esValido = false;
    }

    // --- REGLA 3: Campo de Contraseña - No vacío y longitud mínima ---
    const passwordValor = passwordInput.value.trim();
    if (passwordValor === '') {
        errorPassword.textContent = 'La contraseña no puede estar vacía.';
        esValido = false;
    } else if (passwordValor.length < 6) { // .length nos da cuántos caracteres tiene el texto
        errorPassword.textContent = 'La contraseña debe tener al menos 6 caracteres.';
        esValido = false;
    }

    // --- Paso 4: ¿El Inspector encontró algún problema? ---
    if (esValido) {
        // Si la bandera 'esValido' sigue siendo 'true', ¡todo está perfecto!
        mensajeExito.style.display = 'block'; // Mostrar el mensaje de éxito
        // Aquí es donde normalmente se enviaría el formulario a un servidor:
        // alert('Formulario enviado exitosamente (simulado)!');
        // registroForm.submit(); // Descomentar esto para que el formulario se envíe realmente
    } else {
        // Si la bandera 'esValido' es 'false', significa que hubo al menos un error.
        console.log('El formulario contiene errores. No se puede enviar.');
    }
}

// --- Paso 5: ¡Activar el Inspector! (Escuchar el evento 'submit') ---
// Le decimos al formulario: "Cuando alguien intente 'enviarte' (submit)..."
registroForm.addEventListener('submit', validarFormulario); // "...ejecuta nuestra función 'validarFormulario'."

// También podemos limpiar los errores cada vez que el usuario escribe en un campo
nombreInput.addEventListener('input', limpiarErrores);
emailInput.addEventListener('input', limpiarErrores);
passwordInput.addEventListener('input', limpiarErrores);

