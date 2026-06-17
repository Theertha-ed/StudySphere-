window.onload = function () {
    loadTasks();
    updateCount();
};

function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Enter a task");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({
        text: task,
        completed: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    loadTasks();

    input.value = "";
}

function loadTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
            <span style="
                text-decoration:${task.completed ? 'line-through' : 'none'};
            ">
                ${task.text}
            </span>

            <div>
                <button onclick="toggleTask(${index})">
                    ${task.completed ? 'Undo' : 'Done'}
                </button>

                <button onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateCount();
}

function toggleTask(index) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks[index].completed = !tasks[index].completed;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    loadTasks();
}

function deleteTask(index) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    loadTasks();
}

function updateCount() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let completed = tasks.filter(task => task.completed).length;

    document.getElementById("taskCount").innerText =
        `Completed: ${completed} / ${tasks.length}`;

    let percentage = 0;

    if (tasks.length > 0) {
        percentage = (completed / tasks.length) * 100;
    }

    document.getElementById("progress").style.width =
        percentage + "%";
}