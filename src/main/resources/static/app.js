const apiUrl = '/api/tasks';
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const taskForm = document.getElementById('taskForm');

async function fetchTasks() {
    const response = await fetch(apiUrl);
    const tasks = await response.json();
    renderTasks(tasks);
}

function renderTasks(tasks) {
    taskList.innerHTML = '';
    taskCount.textContent = `${tasks.length} task${tasks.length === 1 ? '' : 's'}`;

    if (tasks.length === 0) {
        taskList.innerHTML = '<p class="empty-state">No tasks yet. Add one above.</p>';
        return;
    }

    tasks.forEach(task => {
        const card = document.createElement('article');
        card.className = `task-card${task.completed ? ' completed' : ''}`;

        const titleRow = document.createElement('div');
        titleRow.className = 'task-row';

        const title = document.createElement('h3');
        title.className = 'task-title';
        title.textContent = task.title;

        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = task.completed ? 'Completed' : 'Open';
        if (task.completed) badge.classList.add('status');

        titleRow.append(title, badge);

        const description = document.createElement('p');
        description.className = 'task-desc';
        description.textContent = task.description || 'No description provided.';

        const meta = document.createElement('div');
        meta.className = 'task-meta';
        const due = document.createElement('span');
        due.textContent = task.dueDate ? `Due: ${task.dueDate}` : 'No due date';
        meta.appendChild(due);

        if (task.taskType === 'URGENT' || task.urgencyLevel) {
            const urgent = document.createElement('span');
            urgent.className = 'badge urgent';
            urgent.textContent = 'Urgent';
            meta.appendChild(urgent);
        }

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const toggle = document.createElement('button');
        toggle.textContent = task.completed ? 'Mark Open' : 'Mark Done';
        toggle.addEventListener('click', () => toggleTask(task.id));

        const remove = document.createElement('button');
        remove.className = 'delete';
        remove.textContent = 'Delete';
        remove.addEventListener('click', () => deleteTask(task.id));

        actions.append(toggle, remove);

        card.append(titleRow, description, meta, actions);
        taskList.appendChild(card);
    });
}

async function createTask(payload) {
    await fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    });
    await fetchTasks();
}

async function toggleTask(id) {
    await fetch(`${apiUrl}/${id}/toggle`, { method: 'PUT' });
    await fetchTasks();
}

async function deleteTask(id) {
    await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
    await fetchTasks();
}

taskForm.addEventListener('submit', async event => {
    event.preventDefault();

    const payload = {
        title: document.getElementById('title').value.trim(),
        description: document.getElementById('description').value.trim(),
        dueDate: document.getElementById('dueDate').value || null,
        urgent: document.getElementById('urgent').checked
    };

    if (!payload.title) {
        return;
    }

    await createTask(payload);
    taskForm.reset();
});

fetchTasks();
