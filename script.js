let selectedDay = null;
let tasks = {};

document.querySelectorAll('.day').forEach(day => {
  day.addEventListener('click', () => {
    document.querySelectorAll('.day').forEach(d => d.classList.remove('active'));
    day.classList.add('active');
    selectedDay = day.dataset.day;
    document.getElementById('selected-day').innerText = selectedDay + " Tasks";
    renderTasks();
  });
});

function addTask() {
  if (!selectedDay) {
    alert("Select a day first!");
    return;
  }
  const taskInput = document.getElementById('task-input');
  const dateInput = document.getElementById('task-date');
  const task = taskInput.value;
  const dueDate = dateInput.value;

  if (task.trim() === "") return;

  if (!tasks[selectedDay]) tasks[selectedDay] = [];

  tasks[selectedDay].push({ text: task, done: false, date: dueDate, time: "general" });
  taskInput.value = "";
  dateInput.value = "";
  renderTasks();
  renderAllTasks();
}

function renderTasks() {
  const taskList = document.getElementById('task-list');
  const morning = document.getElementById('morning');
  const afternoon = document.getElementById('afternoon');
  const evening = document.getElementById('evening');
  taskList.innerHTML = "";
  morning.innerHTML = "";
  afternoon.innerHTML = "";
  evening.innerHTML = "";

  if (!tasks[selectedDay]) return;

  let doneCount = 0;
  tasks[selectedDay].forEach((t, i) => {
    let li = document.createElement('li');
    li.textContent = t.text + (t.date ? ` (Due: ${t.date})` : "");
    if (t.done) li.classList.add('done');
    li.onclick = () => {
      t.done = !t.done;
      renderTasks();
      renderAllTasks();
    };
    taskList.appendChild(li);

    if (t.done) doneCount++;
  });

  document.getElementById('progress-text').innerText =
    `Progress: ${doneCount}/${tasks[selectedDay].length}`;
}

function renderAllTasks() {
  const allList = document.getElementById('all-tasks-list');
  allList.innerHTML = "";

  for (let day in tasks) {
    tasks[day].forEach(t => {
      let li = document.createElement('li');
      li.textContent = `${day}: ${t.text} ${t.date ? `(Due: ${t.date})` : ""}`;
      if (t.done) li.classList.add('done');
      allList.appendChild(li);
    });
  }
}
