import db from "../../db";


export async function getAllTasks() {
  const tasks = await db.tasks.toArray();

  return tasks || [];
}
