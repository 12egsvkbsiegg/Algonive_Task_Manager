let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");
const form = document.getElementById("taskForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const task = {
    id: Date.now(),
    title: title.value,
    description: description.value,
    dueDate: dueDate.value,
    completed: false,
  };

  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  form.reset();
  displayTasks(tasks);
});

function displayTasks(list) {
  taskList.innerHTML = "";

  list.forEach((task) => {
    const div = document.createElement("div");
    div.className = "task";

    div.innerHTML = `
      <div class="task-view ${task.completed ? "completed" : ""}">
        <h3>${task.title}</h3>
        <p>${task.description}</p>
        <small>Due: ${task.dueDate}</small><br>

        <button class="complete-btn" onclick="toggleStatus(${task.id})">
          ${task.completed ? "Undo" : "Mark Done"}
        </button>
        <button class="edit-btn" onclick="enableEdit(${task.id})">Edit</button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
      </div>

      <div class="task-edit hidden" id="edit-${task.id}">
        <input type="text" id="edit-title-${task.id}" value="${task.title}">
        <textarea id="edit-desc-${task.id}">${task.description}</textarea>
        <input type="date" id="edit-date-${task.id}" value="${task.dueDate}">
        <button class="complete-btn" onclick="saveEdit(${task.id})">Save</button>
        <button class="delete-btn" onclick="cancelEdit()">Cancel</button>
      </div>
    `;

    taskList.appendChild(div);
  });
}

function toggleStatus(id) {
  tasks = tasks.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t,
  );
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks(tasks);
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks(tasks);
}

function enableEdit(id) {
  document
    .querySelectorAll(".task-edit")
    .forEach((e) => e.classList.add("hidden"));
  document
    .querySelectorAll(".task-view")
    .forEach((e) => e.classList.remove("hidden"));

  document.getElementById(`edit-${id}`).classList.remove("hidden");
  document
    .getElementById(`edit-${id}`)
    .previousElementSibling.classList.add("hidden");
}

function saveEdit(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  task.title = document.getElementById(`edit-title-${id}`).value;
  task.description = document.getElementById(`edit-desc-${id}`).value;
  task.dueDate = document.getElementById(`edit-date-${id}`).value;

  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks(tasks);
}

function cancelEdit() {
  displayTasks(tasks);
}

function filterTasks(type) {
  if (type === "all") displayTasks(tasks);
  if (type === "pending") displayTasks(tasks.filter((t) => !t.completed));
  if (type === "completed") displayTasks(tasks.filter((t) => t.completed));
}

displayTasks(tasks);
