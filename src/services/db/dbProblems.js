import db from "../../db";


export async function getAllProblems() {
  const problems = await db.problems.toArray();

  return problems || [];
}

export async function getProblemsOrderedByRecentlySolved() {
  const problems = await db.problems.orderBy('solvedAt').reverse().toArray();

  return problems || [];
}

export async function createProblem(problem) {
  await db.problems.add(problem);
}

export async function updateProblem(id, updatedFields) {
  await db.problems.update(id, updatedFields);
}

export async function deleteProblem(id) {
  await db.problems.delete(id);
}