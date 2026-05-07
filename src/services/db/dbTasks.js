import db from "../../db";


export async function getAllTasks() {
  const tasks = await db.tasks.toArray();

  return tasks || [];
}

export async function getAllTasksByRecentlyCreated() {
  const tasks = await db.tasks.orderBy('createdAt').reverse().toArray();

  return tasks || [];
}

export async function createTask(task) {
  await db.tasks.add(task);
}

export async function updateTask(id, updatedFields) {
  await db.tasks.update(id, updatedFields);
}

export async function deleteTask(id) {
  await db.tasks.delete(id);
}