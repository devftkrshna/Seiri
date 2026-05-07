import { subDays, startOfDay } from "date-fns";
import { db } from "../../db";


export async function getAllPomodoros() {
  const pomodoros = await db.pomodoros.toArray();

  return pomodoros || [];
}

export async function getTodayPomodoros() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const pomodoros = await db.pomodoros.where('completedAt').above(today.toISOString()).toArray();

  return pomodoros || [];
}

export async function getPomodorosFromLastNDays(numberOfDays) {
  const daysAgo = subDays(startOfDay(new Date()), numberOfDays);

  const pomodoros = await db.pomodoros.where('completedAt').above(daysAgo.toISOString()).toArray();

  return pomodoros || [];
}

export async function createPomodoro(pomodoro) {
  await db.pomodoros.add(pomodoro);
}
