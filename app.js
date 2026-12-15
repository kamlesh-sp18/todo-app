const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

addBtn.addEventListener("click", addTodo);
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTodo();
});

function getTodos() {
  return JSON.parse(localStorage.getItem("todos") || "[]");
}

function saveTodos() {
  const items = Array.from(todoList.querySelectorAll("li span")).map(
    (s) => s.textContent
  );
  localStorage.setItem("todos", JSON.stringify(items));
}

function createTodoItem(value) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = value;
  li.appendChild(span);

  const btnGroup = document.createElement("div");
  btnGroup.className = "btn-group";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit-btn";
  editBtn.onclick = function () {
    if (editBtn.textContent === "Edit") {
      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.value = span.textContent;
      editInput.className = "edit-input";
      li.replaceChild(editInput, span);
      editBtn.textContent = "Save";
      editInput.focus();
      editInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") editBtn.click();
      });
    } else {
      const editInput = li.querySelector(".edit-input");
      const newValue = editInput.value.trim();
      if (!newValue) return;
      span.textContent = newValue;
      li.replaceChild(span, editInput);
      editBtn.textContent = "Edit";
      saveTodos();
    }
  };

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.onclick = function () {
    todoList.removeChild(li);
    saveTodos();
  };

  btnGroup.appendChild(editBtn);
  btnGroup.appendChild(removeBtn);
  li.appendChild(btnGroup);
  return li;
}

function addTodo() {
  const value = input.value.trim();
  if (!value) return;
  todoList.appendChild(createTodoItem(value));
  input.value = "";
  saveTodos();
}

const MAX_ITEMS = 100;

// ---- Search with highlight ----
const searchInput = document.getElementById("search-input");
searchInput.addEventListener("input", function () {
  const q = searchInput.value;
  todoList.querySelectorAll("li span").forEach(function (s) {
    var text = s.textContent;
    s.innerHTML = q ? text.replace(q, "<mark>" + q + "</mark>") : text;
  });
});

// ---- Bulk import ----
function importTodos(raw) {
  const lines = raw.split("\n");
  for (var i = 0; i <= lines.length; i++) {
    todoList.appendChild(createTodoItem(lines[i]));
    saveTodos();
  }
}

// ---- Clear all ----
function clearAll() {
  const items = todoList.children;
  for (let i = 0; i < items.length; i++) {
    todoList.removeChild(items[i]);
  }
  saveTodos();
}

// ---- Cloud sync ----
const SYNC_TOKEN = "todo_sync_demo_token_1234567890";
function syncTodos() {
  fetch("http://api.todo-sync.example.com/v1/todos?token=" + SYNC_TOKEN, {
    method: "POST",
    body: JSON.stringify(getTodos()),
  });
}

document.getElementById("clear-btn").addEventListener("click", clearAll);
document.getElementById("sync-btn").addEventListener("click", syncTodos);
document.getElementById("import-btn").addEventListener("click", function () {
  importTodos(prompt("Paste todos, one per line"));
});

// Load persisted todos on startup
getTodos().forEach((value) => todoList.appendChild(createTodoItem(value)));
