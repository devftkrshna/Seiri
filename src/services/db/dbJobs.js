import db from "../../db";


export async function getAllJobs() {
  const jobs = await db.jobs.toArray();

  return jobs || [];
}
