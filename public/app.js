const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// 1. Buscar tarefas do servidor e renderizar na tela
async function loadTasks() {
  const response = await fetch('/tasks');
  const tasks = await response.json();

  taskList.innerHTML = ''; // limpa a lista antes de redesenhar

  tasks.forEach(task => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    // Texto da tarefa (clicar alterna concluída/não concluída)
    const span = document.createElement('span');
    span.classList.add('title');
    span.textContent = task.title;
    span.addEventListener('click', () => toggleTask(task.id, !task.done));

    // Botão de excluir
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.textContent = '✕';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// 2. Criar uma nova tarefa
async function createTask(title) {
  await fetch('/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });
  await loadTasks();
}

// 3. Alternar concluída/não concluída
async function toggleTask(id, done) {
  await fetch(`/tasks/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done })
  });
  await loadTasks();
}

// 4. Excluir tarefa
async function deleteTask(id) {
  await fetch(`/tasks/${id}`, { method: 'DELETE' });
  await loadTasks();
}

// Quando o formulário for enviado
taskForm.addEventListener('submit', async (event) => {
  event.preventDefault(); // evita que a página recarregue
  const title = taskInput.value.trim();
  if (!title) return;

  await createTask(title);
  taskInput.value = '';
});

// Carrega as tarefas assim que a página abre
loadTasks();