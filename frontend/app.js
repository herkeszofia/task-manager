const API_URL = "http://127.0.0.1:8000/tasks";

async function getTasks() {

    const response = await fetch(API_URL);

    const tasks = await response.json();

    const taskContainer = document.getElementById("tasks");

    taskContainer.innerHTML = "";

    tasks.forEach(task => {

        taskContainer.innerHTML += `

        <div class="task-card">

            <div class="d-flex justify-content-between align-items-start mb-3">

                <div>
                    <h4>${task.title}</h4>

                    <p class="opacity-75 mb-0">
                        ${task.description || "Nincs leírás"}
                    </p>
                </div>

                <span class="status-badge ${task.status}">
                    ${
                        task.status === "pending"
                            ? "Függőben"
                            : task.status === "in_progress"
                            ? "Folyamatban"
                            : task.status === "done"
                            ? "Kész"
                            : task.status
                    }
                </span>

            </div>

            <div class="d-flex gap-2">

                <select
                    class="form-select"
                    onchange="updateStatus(${task.id}, this.value)"
                >
                    <option value="pending" ${task.status === 'pending' ? 'selected' : ''}>
                        Függőben
                    </option>

                    <option value="in_progress" ${task.status === 'in_progress' ? 'selected' : ''}>
                        Folyamatban
                    </option>

                    <option value="done" ${task.status === 'done' ? 'selected' : ''}>
                        Kész
                    </option>
                </select>

                <button
                    class="btn btn-danger"
                    onclick="deleteTask(${task.id})"
                >
                    Törlés
                </button>

            </div>

        </div>
        `;
    });
}

async function createTask() {

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    if (!title) {
        alert("A cím kötelező");
        return;
    }

    await fetch(API_URL, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title: title,
            description: description,
            status: "pending"
        })
    });

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";

    getTasks();
}

async function updateStatus(id, status) {

    await fetch(`${API_URL}/${id}`, {
        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            status: status
        })
    });

    getTasks();
}

async function deleteTask(id) {

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    getTasks();
}

getTasks();