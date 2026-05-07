import db from "../../db";


export async function getAllJobs() {
  const jobs = await db.jobs.toArray();

  return jobs || [];
}

export async function createJob(job) {
  await db.jobs.add(job);
}

export async function updateJob(id, updatedFields) {
  await db.jobs.update(id, updatedFields);
}

export async function deleteJob(id) {
  await db.jobs.delete(id);
}