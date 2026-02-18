let tasks = [];
let showDoneOnly = false;

const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const table = document.getElementById("taskTable");

const addBtn = document.getElementById("addBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const filterBtn = document.getElementById("filterBtn");

addBtn.addEventListener("click", addTask);
deleteAllBtn.addEventListener("click", deleteAll);
filterBtn.addEventListener("click", filterDone);

function render() {
    table.innerHTML = "";

    let filtered = showDoneOnly
        ? tasks.filter(t => t.done)
        : tasks;

    if (filtered.length === 0) {
        table.innerHTML =
            `<tr><td colspan="4" class="empty">No task found</td></tr>`;
        return;
    }

    filtered.forEach((task, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td class="${task.done ? 'done' : ''}">${task.text}</td>
            <td>${task.date || "-"}</td>
            <td><input type="checkbox" ${task.done ? "checked" : ""}></td>
            <td><button class="action-btn">Delete</button></td>
        `;

        // checkbox event
        row.querySelector("input").addEventListener("change", () => {
            toggleStatus(index);
        });

        // delete button event
        row.querySelector("button").addEventListener("click", () => {
            deleteTask(index);
        });

        table.appendChild(row);
    });
}

function addTask() {
    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({
        text: text,
        date: dateInput.value,
        done: false
    });

    taskInput.value = "";
    dateInput.value = "";

    render();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    render();
}

function deleteAll() {
    tasks = [];
    render();
}

function toggleStatus(index) {
    tasks[index].done = !tasks[index].done;
    render();
}

function filterDone() {
    showDoneOnly = !showDoneOnly;
    render();
}

render();
