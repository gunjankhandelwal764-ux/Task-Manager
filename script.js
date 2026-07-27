const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks when page opens
window.onload = loadTasks;

// Add Task
addBtn.addEventListener("click", addTask);

// Add task by pressing Enter
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {
    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    createTask(task, false);
    saveTask(task, false);

    taskInput.value = "";
}

function createTask(task, completed) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task;
    span.classList.add("task-text");

    if (completed) {
        span.classList.add("completed");
    }

    // Toggle Complete
    span.addEventListener("click", function () {
        span.classList.toggle("completed");
        updateLocalStorage();
    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateLocalStorage();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

// Save Task
function saveTask(task, completed) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({
        text: task,
        completed: completed
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load Tasks
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function (task) {
        createTask(task.text, task.completed);
    });
}

// Update Storage
function updateLocalStorage() {
    const tasks = [];

    document.querySelectorAll("#taskList li").forEach(function (li) {
        tasks.push({
            text: li.querySelector(".task-text").textContent,
            completed: li.querySelector(".task-text").classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}