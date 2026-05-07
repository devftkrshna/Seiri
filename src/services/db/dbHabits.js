import db from "../../db";


// Habits

export async function getHabitsBy(filter = "order") {
  const habits = await db.habits.orderBy(filter).toArray();

  return habits || [];
}

export async function getHabitsCount() {
  const count = await db.habits.count();

  return count || 0;
}

export async function createHabit(habit) {
  await db.habits.add(habit);
}

export async function updateHabit(id, updatedFields) {
  await db.habits.update(id, updatedFields);
}

export async function deleteHabit(id) {
  await db.habits.delete(id);
}

// Habit Logs

export async function getHabitLogs() {
  const logs = await db.habitLogs.toArray();

  return logs || [];
}

export async function createHabitLog(log) {
  await db.habitLogs.add(log);
}

export async function updateHabitLog(id, updatedFields) {
  await db.habitLogs.update(id, updatedFields);
}

export async function deleteHabitLogsByHabitId(habitId) {
  await db.habitLogs.where('habitId').equals(habitId).delete();

}

