import db from "../../db";


export async function getAllProblems() {
  const problems = await db.problems.toArray();

  return problems || [];
}

export async function getProblemsOrderedByRecentlySolved() {
  const problems = await db.problems.orderBy('solvedAt').reverse().toArray();

  return problems || [];
}