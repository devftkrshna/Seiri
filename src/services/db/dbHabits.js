import db from "../../db";


export async function getHabitsBy(filter = "order") {
  const habits = await db.habits.orderBy(filter).toArray();

  return habits || [];
}

export async function getHabitLogs() {
  const logs = await db.habitLogs.toArray();

  return logs || [];
}