let tasks = JSON.parse(
    localStorage.getItem("studyTasks") || "[]"
);

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const progress = document.getElementById("progress");

function saveTasks() {
    localStorage.setItem(
        "studyTasks",
        JSON.stringify(tasks)
    );
}

function showTasks() {
    list.innerHTML = "";

    let completed = 0;

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const name = document.createElement("span");
        name.textContent = task.name;

        if (task.done) {
            name.classList.add("done");
            completed++;
        }

        name.addEventListener("click", () => {
            tasks[index].done = !tasks[index].done;
            saveTasks();
            showTasks();
        });

        const remove = document.createElement("button");
        remove.textContent = "Delete";

        remove.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        });

        li.append(name, remove);
        list.appendChild(li);
    });

    progress.textContent =
        "Completed: " + completed + " / " + tasks.length;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const value = input.value.trim();

    if (value !== "") {
        tasks.push({
            name: value,
            done: false
        });

        saveTasks();
        input.value = "";
        showTasks();
    }
});

showTasks();