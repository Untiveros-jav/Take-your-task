// Guarda el arreglo de tareas en el almacenamiento local del navegador.
export function saveTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

//Crea otra función, loadTasks, con tu línea de JSON.parse, también con export.
export function loadTasks() {
    return JSON.parse(localStorage.getItem('tasks')) || [];
}