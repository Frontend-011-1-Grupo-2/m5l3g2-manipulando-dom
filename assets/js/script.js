// 1. Seleccion de elementos del DOM
const tareaInput = document.getElementById('tareaInput');
const btnAgregarTarea = document.getElementById('btnAgregarTarea');
const listaTareas = document.getElementById('listaTareas');

const crearLi = () => {
  // Validar que el campo no esté vacío
  if (tareaInput.value.trim() !== '') {
    const nuevaTarea = document.createElement('li');

    // Asignarle contenido
    nuevaTarea.textContent = tareaInput.value;

    // Agregarle estilo (con clases de bootstrap)
    nuevaTarea.classList.add('list-group-item');

    // Insertar elemento en el DOM (dentro de la <ul>)
    listaTareas.appendChild(nuevaTarea);

    // Limpiar el input
    tareaInput.value = '';
  } else {
    alert('Por favor escribe una tarea válida');
  }
};

// 2. Funcionalidad de Agregar Tarea
btnAgregarTarea.addEventListener('click', () => {
  crearLi();
});

// 3. Funcionalidad de Agregar tarea (usando tecla Enter)
tareaInput.addEventListener('keypress', (event) => {
  // Escuchamos solamente la tecla 'Enter'
  if (event.key === 'Enter') {
    // btnAgregarTarea.click() // simula evento click en btnAgregarTarea
    crearLi();
  }
});

// 4. Funcionalidad de Eliminar Tarea: Delegación de Eventos
listaTareas.addEventListener('click', (event) => {
  // Verificamos si el elemento clickeado (target) es un 'LI'
  if (event.target.tagName === 'LI') {
    // event.target representa al elemento clickeado
    event.target.remove();
  }
});
