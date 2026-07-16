const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const summary = document.querySelector('#summary');

let tasks = JSON.parse(localStorage.getItem('todo-tasks') || '[]');

function saveTasks() {
  localStorage.setItem('todo-tasks', JSON.stringify(tasks));
}

function render() {
  list.innerHTML = '';

  if (!tasks.length) {
    list.innerHTML = '<li class="empty">暂无待办任务</li>';
    summary.textContent = '还没有任务，开始安排今天吧。';
    return;
  }

  const completed = tasks.filter((task) => task.done).length;
  summary.textContent = `已完成 ${completed} / ${tasks.length} 项任务`;

  tasks.forEach((task) => {
    const item = document.createElement('li');
    item.className = `task-item${task.done ? ' done' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `task-${task.id}`;
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      task.done = checkbox.checked;
      saveTasks();
      render();
    });

    const label = document.createElement('label');
    label.htmlFor = checkbox.id;
    label.textContent = task.title;

    item.append(checkbox, label);
    list.append(item);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;

  tasks.unshift({ id: Date.now(), title, done: false });
  saveTasks();
  input.value = '';
  input.focus();
  render();
});

render();
