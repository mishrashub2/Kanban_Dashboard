const STORAGE_KEY = "kanban-board-tasks-v1";
const STATUSES = ["todo", "inprogress", "done"];
const taskLists = {
  todo: document.getElementById("todo-list"),
  inprogress: document.getElementById("inprogress-list"),
  done: document.getElementById("done-list"),
};

const counts = {
  todo: document.getElementById("count-todo"),
  inprogress: document.getElementById("count-inprogress"),
  done: document.getElementById("count-done"),
};

let tasks = loadTasks();
let draggedTaskId = null;
let editingTaskId = null;

const addTaskBtn = document.getElementById("addTaskBtn");
const taskModal = document.getElementById("taskModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelBtn = document.getElementById("cancelBtn");
const taskForm = document.getElementById("taskForm");
const taskIdInput = document.getElementById("taskId");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("dueDate");

addTaskBtn.addEventListener("click", () => openModal());
closeModalBtn.addEventListener("click", closeModal);
cancelBtn.addEventListener("click", closeModal);

taskModal.addEventListener("click", (event) => {
  if (event.target === taskModal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const priority = priorityInput.value;
  const dueDate = dueDateInput.value;

  if (!title || !description || !priority) {
    alert("Please fill in the title, description, and priority.");
    return;
  }

  if (editingTaskId) {
    tasks = tasks.map((task) =>
      task.id === editingTaskId ? { ...task, title, description, priority, dueDate } : task
    );
  } else {
    tasks.push({
      id: createId(),
      title,
      description,
      priority,
      dueDate,
      status: "todo",
    });
  }

  saveTasks();
  closeModal();
  renderBoard();
});

function loadTasks() {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY);
    const parsed = storedTasks ? JSON.parse(storedTasks) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Unable to load tasks", error);
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `task-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function renderBoard() {
  STATUSES.forEach((status) => {
    const columnTasks = tasks.filter((task) => task.status === status);
    const list = taskLists[status];

    if (!list) return;

    list.innerHTML = "";

    if (columnTasks.length === 0) {
      const emptyState = document.createElement("div");
      emptyState.className = "empty-state";
      emptyState.textContent = "No tasks here yet";
      list.appendChild(emptyState);
    } else {
      columnTasks.forEach((task) => {
        const card = document.createElement("article");
        card.className = "task-card";
        card.draggable = true;
        card.dataset.id = task.id;
        card.dataset.priority = task.priority;
        card.innerHTML = `
          <div class="task-title">${escapeHtml(task.title)}</div>
          <div class="task-description">${escapeHtml(task.description)}</div>
          <div class="task-meta">
            <span class="badge priority-${task.priority.toLowerCase()}">${escapeHtml(task.priority)}</span>
            ${task.dueDate ? `<span class="badge">Due ${escapeHtml(task.dueDate)}</span>` : ""}
          </div>
          <div class="card-actions">
            <button class="edit-btn" data-action="edit" type="button">Edit</button>
            <button class="delete-btn" data-action="delete" type="button">Delete</button>
          </div>
        `;

        card.addEventListener("dragstart", () => {
          draggedTaskId = task.id;
          card.classList.add("dragging");
        });

        card.addEventListener("dragend", () => {
          card.classList.remove("dragging");
          draggedTaskId = null;
        });

        card.addEventListener("click", (event) => {
          const action = event.target.dataset.action;
          if (action === "edit") {
            openModal(task);
          }
          if (action === "delete") {
            deleteTask(task.id);
          }
        });

        list.appendChild(card);
      });
    }

    counts[status].textContent = columnTasks.length;
  });
}

function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  saveTasks();
  renderBoard();
}

function openModal(task = null) {
  editingTaskId = task ? task.id : null;
  document.getElementById("modalTitle").textContent = task ? "Edit Task" : "Add Task";

  if (task) {
    titleInput.value = task.title;
    descriptionInput.value = task.description;
    priorityInput.value = task.priority;
    dueDateInput.value = task.dueDate || "";
    taskIdInput.value = task.id;
  } else {
    taskForm.reset();
    taskIdInput.value = "";
  }

  taskModal.classList.remove("hidden");
  taskModal.setAttribute("aria-hidden", "false");
  titleInput.focus();
}

function closeModal() {
  taskModal.classList.add("hidden");
  taskModal.setAttribute("aria-hidden", "true");
  taskForm.reset();
  editingTaskId = null;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

Object.entries(taskLists).forEach(([status, list]) => {
  list.addEventListener("dragover", (event) => {
    event.preventDefault();
  });

  list.addEventListener("drop", (event) => {
    event.preventDefault();
    const taskToMove = tasks.find((task) => task.id === draggedTaskId);

    if (taskToMove) {
      taskToMove.status = status;
      saveTasks();
      renderBoard();
    }
  });
});

renderBoard();
