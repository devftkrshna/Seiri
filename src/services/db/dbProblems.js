import db from "../../db";


export async function getAllProblems() {
  const problems = await db.problems.toArray();

  return problems || [];
}
