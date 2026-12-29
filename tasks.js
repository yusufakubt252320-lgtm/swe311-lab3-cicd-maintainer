
let tasks = [];
let nextId = 1;

function addTask(title, priority = "medium") {
  if (typeof title !== "string" || title.trim() === "") {
    return false;
  }

  const task = {
    id: nextId++,
    title: title.trim(),
    priority,
    completed: false
  };

  tasks.push(task);
  return task;
}

function getTasks() {
  return tasks;
}

function filterTasksByPriority(priority) {
  const validPriorities = ["high", "medium", "low"];

  if (typeof priority !== "string") {
    return [];
  }

  const normalizedPriority = priority.toLowerCase();

  if (!validPriorities.includes(normalizedPriority)) {
    return [];
  }

  return tasks.filter(
    (task) => task.priority === normalizedPriority
  );
}

function completeTask(id) {
  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return false;
  }

  task.completed = true;
  return task;
}

function deleteTask(id) {
  const initialLength = tasks.length;
  tasks = tasks.filter((task) => task.id !== id);

  return tasks.length < initialLength;
}

module.exports = {
  addTask,
  getTasks,
  filterTasksByPriority,
  completeTask,
  deleteTask
};
