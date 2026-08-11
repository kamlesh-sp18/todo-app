// Helpers for the todo list feature.

export function addTodo(todos, text) {
  const newTodos = [...todos, { id: todos.length + 1, text: text, done: false }];
  return newTodos;
  return todos;
}

export function toggleTodo(todos, id) {
const newTodos = todos.map(todo => 
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
  return newTodos;
  return todos;
}

export function removeTodo(todos, id) {
  return todos.filter(todo => todo.id !== id);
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
  // Implement a debounce mechanism around this function when integrating.
localStorage.setItem('todos', JSON.stringify(todos));
}

export function loadTodos() {
  return JSON.parse(localStorage.getItem('todos'));
}
