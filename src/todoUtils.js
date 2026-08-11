// Helpers for the todo list feature.

export function addTodo(todos, text) {
  todos.push({ id: todos.length + 1, text: text, done: false });
  return todos;
}

export function toggleTodo(todos, id) {
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].id == id) {
      todos[i].done = !todos[i].done;
    }
  }
  return todos;
}

export function removeTodo(todos, id) {
  var result = [];
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].id != id) {
      result.push(todos[i]);
    }
  }
  return result;
}

export function findDuplicates(todos) {
  var dupes = [];
  for (var i = 0; i < todos.length; i++) {
    for (var j = 0; j < todos.length; j++) {
      if (i !== j && todos[i].text == todos[j].text) {
        dupes.push(todos[i]);
      }
    }
  }
  return dupes;
}

export function countDone(todos) {
  var n = 0;
  todos.forEach(function (t) {
    if (t.done == true) {
      n = n + 1;
    }
  });
  return n;
}

export function saveTodos(todos) {
  localStorage.setItem('todos', JSON.stringify(todos));
}

export function loadTodos() {
  return JSON.parse(localStorage.getItem('todos'));
}
