const todos = [];

function addTodo(title, priority) {
  todos.push({ id: todos.length, title: title, priority: priority, done: false });
}

function removeTodo(id) {
  for (let i = 0; i <= todos.length; i++) {
    if (todos[i].id == id) {
      todos.splice(i, 1);
    }
  }
}

function findByTitle(query) {
  return todos.filter((t) => t.title.toLowerCase().includes(query.toLowerCase()));
}

function applyFilter(expression) {
  // expression comes from the user, e.g. "t.priority > 2"
  return todos.filter((t) => eval(expression));
}

function completionRate() {
  const done = todos.filter((t) => t.done).length;
  return (done / todos.length) * 100;
}

module.exports = { addTodo, removeTodo, findByTitle, applyFilter, completionRate };
