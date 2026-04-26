let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  let text = document.getElementById("taskInput").value.trim();
  let date = document.getElementById("dueDate").value;

  if (text === "") return;

  tasks.push({
    text: text,
    date: date || "No date",
    done: false
  });

  document.getElementById("taskInput").value = "";
  document.getElementById("dueDate").value = "";

  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

function editTask(index) {
  let newText = prompt("Edit task", tasks[index].text);
  if (newText && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    saveTasks();
    renderTasks();
  }
}

function setFilter(type) {
  filter = type;
  renderTasks();
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

function renderTasks() {
  let list = document.getElementById("list");
  let search = document.getElementById("searchInput").value.toLowerCase();

  list.innerHTML = "";

  let doneCount = 0;

  tasks.forEach((task, index) => {
    if (filter === "done" && !task.done) return;
    if (filter === "pending" && task.done) return;
    if (!task.text.toLowerCase().includes(search)) return;

    if (task.done) doneCount++;

    let li = document.createElement("li");

    li.innerHTML = `
      <div class="task-info">
        <div class="task-text ${task.done ? "done" : ""}" onclick="toggleTask(${index})">
          ${task.text}
        </div>
        <div class="task-date">${task.date}</div>
      </div>

      <div class="actions">
        <button onclick="editTask(${index})">✏️</button>
        <button onclick="deleteTask(${index})">X</button>
      </div>
    `;

    list.appendChild(li);
  });

  document.getElementById("total").innerText = tasks.length;
  document.getElementById("doneCount").innerText = doneCount;
  document.getElementById("pendingCount").innerText = tasks.length - doneCount;
}

renderTasks();