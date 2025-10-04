document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const dateInput = document.getElementById("dateInput");
  const addBtn = document.getElementById("addBtn");
  const filterSelect = document.getElementById("filterSelect");
  const clearBtn = document.getElementById("clearBtn");
  const taskTable = document.getElementById("taskTable");

  let todos = [];

  function renderTasks() {
    taskTable.innerHTML = "";

    const filterValue = filterSelect.value;
    let tasksToShow = todos;

    if (filterValue === "pending") {
      tasksToShow = todos.filter((t) => !t.done);
    } else if (filterValue === "done") {
      tasksToShow = todos.filter((t) => t.done);
    }

    if (tasksToShow.length === 0) {
      taskTable.innerHTML = `<tr><td colspan="4">No tasks available</td></tr>`;
      return;
    }

    tasksToShow.forEach((todo, index) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td class="${todo.done ? "done" : ""}">${todo.task}</td>
        <td>${todo.date || "-"}</td>
        <td>${todo.done ? "Completed" : "Pending"}</td>
        <td>
          <button onclick="toggleTask(${index})">✔</button>
          <button onclick="deleteTask(${index})">🗑</button>
        </td>
      `;
      taskTable.appendChild(row);
    });
  }

  addBtn.addEventListener("click", () => {
    const task = taskInput.value.trim();
    const date = dateInput.value;

    if (!task) {
      alert("Task cannot be empty!");
      return;
    }

    todos.push({ task, date, done: false });
    taskInput.value = "";
    dateInput.value = "";
    renderTasks();
  });

  filterSelect.addEventListener("change", renderTasks);

  clearBtn.addEventListener("click", () => {
    if (confirm("Delete all tasks?")) {
      todos = [];
      renderTasks();
    }
  });

  window.toggleTask = (index) => {
    todos[index].done = !todos[index].done;
    renderTasks();
  };

  window.deleteTask = (index) => {
    todos.splice(index, 1);
    renderTasks();
  };

  renderTasks();
});
