const taskList = document.querySelector('#task-list');

export function renderTask(task, onToggle, onDelete, onEdit) {
    
    const checkbox = document.createElement('input');
    const li = document.createElement('li');
    const deleteBtn = document.createElement('button');
    const text = document.createElement('span');

    checkbox.type = 'checkbox';
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Eliminar';
    text.textContent = task.text;

    // Actualiza el estado completado y refresca la interfaz al cambiar.
    checkbox.addEventListener('change', () => onToggle(task, checkbox.checked));

    // Elimina únicamente la tarea asociada a este botón.
    deleteBtn.addEventListener('click', () => onDelete (task));

    // Permite editar el texto de la tarea al hacer doble clic.
    text.addEventListener('dblclick', () => {
        const nuevoTexto = prompt('Editar tarea:', task.text)?.trim();
        if (nuevoTexto) {
            onEdit(task, nuevoTexto);
        }
    });

    li.append(checkbox, text, deleteBtn);
    taskList.append(li);

    checkbox.checked = task.completed;
    li.classList.toggle('completed', task.completed);   
}