import { saveTasks, loadTasks } from './storage.js';
import {renderTask} from './view.js';

// Referencias a los elementos principales del formulario y la lista.
const form = document.querySelector('#task-form');
const taskList = document.getElementById('task-list');
const taskInput = document.getElementById('task');

// Almacena las tareas en memoria y el filtro seleccionado por el usuario.
let tasks = [];
let currentFilter = 'all';

function toggleTask(task, completed) {
    task.completed = completed;
    commit();
}

function deleteTask(task) {
    tasks = tasks.filter(t => t !== task);
    commit();
}

function editTask(task, nuevoTexto) {
    task.text = nuevoTexto;
    commit();
}

// Devuelve las tareas que deben mostrarse según el filtro actual.
function getVisibleTasks() {
    if (currentFilter === 'pending') {
        return tasks.filter(task => !task.completed);
    }
    if (currentFilter === 'done') {
        return tasks.filter(task => task.completed);
    }
    return tasks;
}


// Guarda los cambios y vuelve a dibujar la lista visible y su contador.
function commit(){
    saveTasks(tasks);
    taskList.innerHTML = '';
    getVisibleTasks().forEach(task => renderTask(task, toggleTask, deleteTask, editTask));
    updateCounter();
    document.querySelectorAll('#filters button').forEach(button => {
        button.classList.toggle('active', button.dataset.filter === currentFilter);
    });
}


// Actualiza el contador con la cantidad de tareas pendientes.
function updateCounter(){
    // Filtra las tareas que aún no han sido completadas.
    const pendingTasks = tasks.filter(task => !task.completed);
    const n = pendingTasks.length;
    const palabra = n === 1 ? 'tarea pendiente' : 'tareas pendientes';

    document.getElementById('counter').textContent = `Tienes ${n} ${palabra}.`;
}

// Procesa el envío del formulario y agrega una nueva tarea.
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = taskInput.value.trim();

    if (taskText) {
        tasks.push({ text: taskText, completed: false });
        commit();
        taskInput.value = '';
    }
});

// Cambia el filtro activo cuando el usuario selecciona un botón.
document.querySelectorAll('#filters button').forEach(button => {
    button.addEventListener('click', () => {
        currentFilter = button.dataset.filter;
        commit();
    });
});

// Recupera las tareas guardadas y realiza el primer renderizado de la aplicación.
tasks = loadTasks();
commit();