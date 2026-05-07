import { startOfDay, subDays } from 'date-fns';
import db from '../db';

export async function getContentsCronologically() {
  const contents = await db.contents.orderBy('createdAt').reverse().toArray();

  return contents || [];
}

export async function getAllTasks() {
  const tasks = await db.tasks.toArray();

  return tasks || [];
}

export async function getAllProblems() {
  const problems = await db.problems.toArray();

  return problems || [];
}

export async function getAllJobs() {
  const jobs = await db.jobs.toArray();

  return jobs || [];
}

export async function getAllContents() {
  const contents = await db.contents.toArray();

  return contents || [];
}

export async function getAllQuickLinks(orderBy = 'order') {
  const quickLinks = await db.quickLinks.orderBy(orderBy).toArray();

  return quickLinks || [];
}

export async function getAllPomodoros() {
  const pomodoros = await db.pomodoros.toArray();

  return pomodoros || [];
}

export async function getTodayPomodoros() {
  const today = new Date(); today.setHours(0,0,0,0);
  const pomodoros = await db.pomodoros.where('completedAt').above(today.toISOString()).toArray();

  return pomodoros || [];
}

export async function getPomodorosFromLastNDays(numberOfDays) {
    const daysAgo = subDays(startOfDay(new Date()), numberOfDays);

    const pomodoros = await db.pomodoros.where('completedAt').above(daysAgo.toISOString()).toArray();

    return pomodoros || [];
}