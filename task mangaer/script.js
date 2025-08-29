let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "All";

function addTask() {
    const text = document.getElementById("taskInput").value.trim();
    const category = document.getElementById("taskCategory").value;

    if (text === "") return alert("Please enter a task!");

    tasks.push({ text, category, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    document.getElementById("taskInput").value = "";
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function filterTasks(cat) {
    filter = cat;
    renderTasks();
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => filter === "All" || task.category === filter);

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = `list-group-item ${task.completed ? "completed" : ""}`;

        const span = document.createElement("span");
        span.textContent = `${task.text} (${task.category})`;
        span.onclick = () => toggleTask(index);

        const delBtn = document.createElement("button");
        delBtn.className = "btn btn-sm btn-danger";
        delBtn.textContent = "✕";
        delBtn.onclick = () => deleteTask(index);

        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });

    const completedCount = tasks.filter(t => t.completed).length;
    document.getElementById("taskCount").textContent = `${completedCount} of ${tasks.length} completed`;
}

// Initial render
renderTasks();
