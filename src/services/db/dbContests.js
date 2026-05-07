import db from "../../db";

export async function getAllContestsOrderedByMoreRecent() {
  const contests = await db.contests.orderBy('date').reverse().toArray();

  return contests || [];
}