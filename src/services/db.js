import db from '../db';

export async function getContentsCronologically() {
  const contents = await db.contents.orderBy('createdAt').reverse().toArray();

  return contents || [];
}

export async function getAllTasks() {
  const tasks = await db.tasks.toArray();

  return tasks || [];
}