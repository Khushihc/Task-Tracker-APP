document.getElementById('addBtn').addEventListener('click', addTask);

function addTask() {
    const data = new FormData();
    data.append('title', document.getElementById('title').value);
    data.append('description', document.getElementById('desc').value);
    data.append('assignee', document.getElementById('assignee').value);
    data.append('due_date', document.getElementById('due').value);

    fetch('../server/save_task.php', { method: 'POST', body: data })
    .then(res => res.text())
    .then(() => {
        clearForm();
        loadTasks();
    })
    .catch(err => alert('Error: ' + err));
}

function clearForm() {
    document.getElementById('title').value = '';
    document.getElementById('desc').value = '';
    document.getElementById('assignee').value = '';
    document.getElementById('due').value = '';
}

function loadTasks() {
    fetch('../server/get_tasks.php')
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById('taskList');
        let html = '';
        if (!data || data.length === 0) {
            container.innerHTML = '<p>No tasks yet.</p>';
            return;
        }
        data.forEach(t => {
            html += `
            <div class="task">
                <b>${escapeHtml(t.title)}</b> <small>(${t.assignee || 'Unassigned'})</small><br>
                <div>${escapeHtml(t.description || '')}</div>
                <small>Due: ${t.due_date || '—'}</small>
                <div class="actions">
                    <select onchange="updateStatus(${t.id}, this.value)">
                        <option value="todo" ${t.status==='todo'?'selected':''}>todo</option>
                        <option value="in-progress" ${t.status==='in-progress'?'selected':''}>in-progress</option>
                        <option value="done" ${t.status==='done'?'selected':''}>done</option>
                    </select>
                    <button class="btn-delete" onclick="deleteTask(${t.id})">Delete</button>
                </div>
            </div>`;
        });
        container.innerHTML = html;
    })
    .catch(err => console.error(err));
}

function updateStatus(id, status) {
    const data = new FormData();
    data.append('id', id);
    data.append('status', status);
    fetch('../server/update_status.php', { method: 'POST', body: data })
    .then(() => loadTasks());
}

function deleteTask(id) {
    if (!confirm('Delete this task?')) return;
    const data = new FormData();
    data.append('id', id);
    fetch('../server/delete_task.php', { method: 'POST', body: data })
    .then(() => loadTasks());
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// initial load
loadTasks();

