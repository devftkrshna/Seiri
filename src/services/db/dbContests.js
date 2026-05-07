import db from "../../db";

export async function getAllContestsOrderedByMoreRecent() {
  const contests = await db.contests.orderBy('date').reverse().toArray();

  return contests || [];
}

export async function createContest(contest) {
  await db.contests.add(contest);
}

export async function deleteContest(id) {
  await db.contests.delete(id);
}