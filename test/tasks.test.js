
const test = require("node:test");
const assert = require("node:assert");

const {
  addTask,
  getTasks,
  filterTasksByPriority,
  completeTask,
  deleteTask
} = require("../tasks");

test("adds a new academic task", () => {
  const task = addTask("Complete SWE311 assignment", "high");

  assert.strictEqual(task.title, "Complete SWE311 assignment");
  assert.strictEqual(task.priority, "high");
  assert.strictEqual(task.completed, false);
});

test("rejects an empty task title", () => {
  assert.strictEqual(addTask(""), false);
});

test("displays all tasks", () => {
  assert.strictEqual(getTasks().length, 1);
});

test("marks a task as completed", () => {
  const task = completeTask(1);

  assert.strictEqual(task.completed, true);
});

test("rejects an invalid task ID", () => {
  assert.strictEqual(completeTask(999), false);
});

test("deletes an existing task", () => {
  assert.strictEqual(deleteTask(1), true);
  assert.strictEqual(getTasks().length, 0);
});

test("filters tasks by priority and returns the correct tasks", () => {
  const highTask = addTask("Submit assignment", "high");
  const mediumTask = addTask("Read lecture notes", "medium");
  const lowTask = addTask("Organize study desk", "low");

  assert.deepStrictEqual(filterTasksByPriority("high"), [highTask]);
  assert.deepStrictEqual(filterTasksByPriority("medium"), [mediumTask]);
  assert.deepStrictEqual(filterTasksByPriority("low"), [lowTask]);
});

test("accepts uppercase and mixed-case priority values", () => {
  const highTask = filterTasksByPriority("HIGH");

  assert.strictEqual(highTask.length, 1);
  assert.strictEqual(highTask[0].title, "Submit assignment");

  assert.strictEqual(
    filterTasksByPriority("Medium")[0].title,
    "Read lecture notes"
  );
});

test("returns an empty array for an invalid priority", () => {
  assert.deepStrictEqual(filterTasksByPriority("urgent"), []);
});

test("returns an empty array for a non-string priority", () => {
  assert.deepStrictEqual(filterTasksByPriority(123), []);
});
